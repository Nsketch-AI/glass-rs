import SwiftUI
import UIKit
import WebKit

// Comparison instrumentation only. Observe the UIKit touches, even if the
// picker claims them, without delaying them or changing gesture recognition.
final class TouchProbe: UIGestureRecognizer {
  weak var area: UIView?
  weak var browser: WKWebView?
  weak var finger: UITouch?
  let marker = UIView()
  override func canPrevent(_ other: UIGestureRecognizer) -> Bool { false }
  override func canBePrevented(by other: UIGestureRecognizer) -> Bool { false }

  private func forward(_ phase: String, _ touch: UITouch) {
    guard let area, let browser else { return }
    let point = touch.location(in: area)
    let end = phase == "up" || phase == "cancel"
    if UserDefaults.standard.bool(forKey: "trace") {
      marker.backgroundColor = .magenta
      marker.isHidden = end
      marker.frame = CGRect(x: point.x - 2, y: area.bounds.midY + 42, width: 4, height: 8)
      if marker.superview == nil { area.addSubview(marker) }
    }
    let x = Double(point.x - area.bounds.midX)
    let y = Double(point.y - area.bounds.midY)
    let trace = UserDefaults.standard.bool(forKey: "trace")
    browser.evaluateJavaScript("window.pairDrag?.('\(phase)',\(x),\(y),\(trace))")
  }
  override func touchesBegan(_ touches: Set<UITouch>, with event: UIEvent) {
    guard let area, let touch = touches.first, finger == nil else { return }
    let position = touch.location(in: area)
    guard area.bounds.contains(position), abs(position.y - area.bounds.midY) < 24 else {
      state = .failed
      return
    }
    finger = touch
    forward("down", touch)
  }
  override func touchesMoved(_ touches: Set<UITouch>, with event: UIEvent) {
    if let finger, touches.contains(finger) { forward("move", finger) }
  }
  override func touchesEnded(_ touches: Set<UITouch>, with event: UIEvent) {
    if let finger, touches.contains(finger) {
      forward("up", finger)
      self.finger = nil
      state = .failed
    }
  }
  override func touchesCancelled(_ touches: Set<UITouch>, with event: UIEvent) {
    if let finger { forward("cancel", finger) }
    self.finger = nil
    state = .failed
  }
}

struct DragOverlay: UIViewRepresentable {
  let probe: TouchProbe
  final class Zone: UIView {
    var probe: TouchProbe?
    override func didMoveToWindow() {
      super.didMoveToWindow()
      guard let probe else { return }
      probe.view?.removeGestureRecognizer(probe)
      probe.area = self
      probe.delaysTouchesBegan = false
      probe.delaysTouchesEnded = false
      probe.cancelsTouchesInView = false
      window?.addGestureRecognizer(probe)
    }
  }
  func makeUIView(context: Context) -> Zone {
    let zone = Zone()
    zone.probe = probe
    zone.isUserInteractionEnabled = false
    return zone
  }
  func updateUIView(_ view: Zone, context: Context) {}
  static func dismantleUIView(_ view: Zone, coordinator: ()) {
    guard let probe = view.probe, probe.area === view else { return }
    probe.view?.removeGestureRecognizer(probe)
    probe.marker.removeFromSuperview()
    probe.finger = nil
  }
}
