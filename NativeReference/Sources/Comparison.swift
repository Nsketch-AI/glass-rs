import AVFoundation
import SwiftUI
import WebKit

struct Sample: Codable, Equatable {
  var theme = UserDefaults.standard.string(forKey: "theme") ?? "dark"
  var kind = UserDefaults.standard.string(forKey: "kind") ?? "Segmented"
  var bg = UserDefaults.standard.string(forKey: "bg") ?? "aurora"
  var playing = !UserDefaults.standard.bool(forKey: "still")
  var transparentClear = UserDefaults.standard.bool(forKey: "transparentClear")
  var automaticGlass = UserDefaults.standard.bool(forKey: "automaticGlass")
  var blueSelection = UserDefaults.standard.bool(forKey: "blueSelection")
  var buttonGlass = UserDefaults.standard.bool(forKey: "buttonGlass")
  var amount = (UserDefaults.standard.string(forKey: "amount").flatMap(Double.init) ?? 0.5)
  var color = UserDefaults.standard.string(forKey: "tint") ?? "None"
  var strong = false
  var selection = UserDefaults.standard.string(forKey: "kind") == "Feed" ? 0 : 1
  var progress = 60.0
  var enabled = true
}

func resource(_ name: String) -> URL {
  Bundle.main.resourceURL!.appending(path: "Media").appending(path: name)
}

struct SDKPanel: UIViewRepresentable {
  @Binding var sample: Sample
  @Binding var status: String
  let probe: TouchProbe

  final class Bridge: NSObject, WKScriptMessageHandler {
    var parent: SDKPanel
    var ready = false
    var previous: Sample?
    init(_ parent: SDKPanel) { self.parent = parent }
    func update(_ webView: WKWebView) {
      guard ready, previous != parent.sample,
        let data = try? JSONEncoder().encode(parent.sample),
        let json = String(data: data, encoding: .utf8)
      else { return }
      previous = parent.sample
      webView.evaluateJavaScript("window.show(\(json))") { _, error in
        if let error {
          print(error)
          self.parent.status = "Preview error"
        }
      }
    }
    func userContentController(
      _ controller: WKUserContentController, didReceive message: WKScriptMessage
    ) {
      guard let body = message.body as? [String: Any] else { return }
      if let warning = body["warning"] as? String { print(warning) }
      if body["ready"] != nil, let view = message.webView {
        ready = true
        update(view)
      }
      if let value = body["selection"] as? Int { parent.sample.selection = value }
      if let value = body["enabled"] as? Bool { parent.sample.enabled = value }
      if let value = body["progress"] as? Double { parent.sample.progress = value }
      if let time = body["time"] as? Double {
        NotificationCenter.default.post(name: Clip.clock, object: time)
      }
      if let value = body["status"] as? String { parent.status = value }
    }
  }
  func makeCoordinator() -> Bridge { Bridge(self) }
  func makeUIView(context: Context) -> WKWebView {
    let config = WKWebViewConfiguration()
    config.allowsInlineMediaPlayback = true
    config.mediaTypesRequiringUserActionForPlayback = []
    config.userContentController.add(context.coordinator, name: "comparison")
    let web = WKWebView(frame: .zero, configuration: config)
    probe.browser = web
    web.scrollView.contentInsetAdjustmentBehavior = .never
    web.scrollView.isScrollEnabled = false
    web.isOpaque = false
    web.isInspectable = true
    let file = resource("index.html")
    if let page = try? String(contentsOf: file, encoding: .utf8) {
      let request = URLRequest(url: URL(string: "https://offline.invalid/")!)
      web.loadSimulatedRequest(request, responseHTML: page)
    }
    return web
  }
  func updateUIView(_ view: WKWebView, context: Context) {
    context.coordinator.parent = self
    context.coordinator.update(view)
  }
  static func dismantleUIView(_ view: WKWebView, coordinator: Bridge) {
    view.configuration.userContentController.removeScriptMessageHandler(forName: "comparison")
  }
}

struct Clip: UIViewRepresentable {
  static let clock = Notification.Name("ai.nsketch.GlassReference.clock")
  let playing: Bool
  final class PlayerView: UIView {
    override class var layerClass: AnyClass { AVPlayerLayer.self }
    let player = AVPlayer(url: resource("clip.mp4"))
    var endObserver: NSObjectProtocol?
    var syncObserver: NSObjectProtocol?
    var running: Bool?
    override init(frame: CGRect) {
      super.init(frame: frame)
      let surface = layer as! AVPlayerLayer
      surface.videoGravity = .resizeAspectFill
      surface.player = player
      player.isMuted = true
      syncObserver = NotificationCenter.default.addObserver(
        forName: Clip.clock, object: nil, queue: .main
      ) { [weak self] note in
        guard let self, let time = note.object as? Double else { return }
        if self.running == false || abs(self.player.currentTime().seconds - time) > 0.070 {
          self.player.seek(
            to: CMTime(seconds: time, preferredTimescale: 600),
            toleranceBefore: .zero, toleranceAfter: .zero)
        }
      }
      endObserver = NotificationCenter.default.addObserver(
        forName: AVPlayerItem.didPlayToEndTimeNotification,
        object: player.currentItem, queue: .main
      ) { [weak self] _ in
        guard let self, running == true else { return }
        player.seek(to: .zero)
        player.play()
      }
    }
    deinit {
      if let syncObserver { NotificationCenter.default.removeObserver(syncObserver) }
      if let endObserver { NotificationCenter.default.removeObserver(endObserver) }
    }
    required init?(coder: NSCoder) { nil }
  }
  func makeUIView(context: Context) -> PlayerView { PlayerView() }
  func updateUIView(_ view: PlayerView, context: Context) {
    guard view.running != playing else { return }
    view.running = playing
    if playing {
      view.player.play()
    } else {
      view.player.pause()
      view.player.seek(
        to: CMTime(seconds: 1, preferredTimescale: 600),
        toleranceBefore: .zero, toleranceAfter: .zero)
    }
  }
}
