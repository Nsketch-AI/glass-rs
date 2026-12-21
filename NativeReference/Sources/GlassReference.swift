import SwiftUI

@main struct GlassReference: App {
  var body: some Scene {
    WindowGroup {
      if UserDefaults.standard.bool(forKey: "toolbar") {
        ToolbarSample()
      } else if UserDefaults.standard.bool(forKey: "selections") {
        SelectionSamples(theme: Sample().theme)
      } else if UserDefaults.standard.bool(forKey: "calibrate") {
        MaterialSamples(theme: Sample().theme)
      } else {
        Comparison()
      }
    }
  }
}

struct Comparison: View {
  @State private var sample = Sample()
  @State private var probe = TouchProbe()
  @State private var paired = UserDefaults.standard.bool(forKey: "paired")
  @State private var status = "Loading"
  private let choices = [
    "Segmented", "Inline", "Feed", "Buttons", "Surface", "Clear", "Switch", "Slider",
  ]
  private let backgrounds =
    ["aurora", "surf", "autumn", "tulips", "day", "night", "black", "gray", "white"]
    + (FileManager.default.fileExists(atPath: resource("clip.mp4").path) ? ["video"] : [])

  @ViewBuilder func backdrop(_ bg: String) -> some View {
    switch bg {
    case "video": Clip(playing: sample.playing)
    case "black": Color.black
    case "white": Color.white
    case "gray": Color(white: 128.0 / 255)
    default:
      if let photo = UIImage(contentsOfFile: resource("photo-\(bg).webp").path) {
        Image(uiImage: photo).resizable().scaledToFill()
      }
    }
  }

  var glass: Glass {
    let material: Glass = sample.kind == "Clear" ? .clear : .regular
    guard
      let rgb = ["Blue": 0x0a84ff, "Pink": 0xff375f, "Mint": 0x32d7e8, "Gold": 0xffb340][
        sample.color]
    else { return material }
    return material.tint(
      Color(
        .sRGB, red: Double(rgb >> 16) / 255, green: Double((rgb >> 8) & 255) / 255,
        blue: Double(rgb & 255) / 255, opacity: sample.strong ? 0.7 : 0.25))
  }

  var picker: some View {
    let names = sample.kind == "Feed" ? ["Keshin", "Agent"] : ["Day", "Week", "Month"]
    return Picker("Period", selection: $sample.selection) {
      ForEach(names.indices, id: \.self) { i in Text(names[i]).tag(i) }
    }.labelsHidden().pickerStyle(.segmented)
  }

  @ViewBuilder var control: some View {
    switch sample.kind {
    case "Inline": picker.frame(width: 240)
    case "Feed": picker.glassEffect(glass, in: .capsule).padding(.horizontal, 16)
    case "Buttons":
      GlassEffectContainer(spacing: 12) {
        HStack(spacing: 16) {
          ForEach(["line.3.horizontal", "magnifyingglass"], id: \.self) { icon in
            Button {
              sample.enabled.toggle()
            } label: {
              Image(systemName: icon).frame(width: 44, height: 44)
            }.buttonStyle(.plain).glassEffect(glass.interactive(), in: .circle)
          }
        }
      }
    case "Surface", "Clear":
      Color.clear.frame(width: 224, height: 128)
        .glassEffect(glass, in: .rect(cornerRadius: 28))
    case "Switch": Toggle("Enabled", isOn: $sample.enabled).labelsHidden().fixedSize()
    case "Slider": Slider(value: $sample.progress, in: 0...100, step: 1).frame(width: 240)
    default: picker.frame(width: 240).glassEffect(glass, in: .capsule)
    }
  }

  func caption(_ title: String, _ subtitle: String) -> some View {
    HStack {
      Text(title).font(.subheadline.weight(.semibold))
      Spacer()
      Text(subtitle).font(.caption).foregroundStyle(.secondary)
    }.padding(.horizontal, 3)
  }

  var body: some View {
    GeometryReader { proxy in
      let width = floor(proxy.size.width) - 32
      let height = floor(min(width * 0.66, (proxy.size.height - 264) / 2) / 2) * 2
      VStack(spacing: 10) {
        HStack {
          Menu {
            Toggle("Mirror Apple drags", isOn: $paired)
            Toggle("Button glass on SDK track", isOn: $sample.buttonGlass)
            Toggle("Automatic SDK appearance", isOn: $sample.automaticGlass)
            Toggle("Blue SDK selection", isOn: $sample.blueSelection)
            Toggle("Transparent SDK Clear", isOn: $sample.transparentClear)
            Picker("Component", selection: $sample.kind) {
              ForEach(choices, id: \.self) { Text($0).tag($0) }
            }
          } label: {
            HStack(spacing: 6) {
              Text(sample.kind).font(.title2.bold())
              Image(systemName: "chevron.down").font(.footnote.bold())
            }.foregroundStyle(.primary)
          }.tint(.primary)
          Spacer()
          if !["Inline", "Slider", "Switch"].contains(sample.kind) {
            Menu {
              Picker("Glass color", selection: $sample.color) {
                ForEach(["None", "Blue", "Pink", "Mint", "Gold"], id: \.self) { Text($0).tag($0) }
              }
              Toggle("Strong tint", isOn: $sample.strong)
            } label: {
              Image(systemName: "paintpalette")
            }.buttonStyle(.glass)
              .accessibilityLabel("Color tint")
          }
          if sample.bg == "video" {
            Button {
              sample.playing.toggle()
            } label: {
              Image(systemName: sample.playing ? "pause.fill" : "play.fill")
            }.buttonStyle(.glass).accessibilityLabel(
              sample.playing ? "Freeze at one second" : "Play")
          }
          Button {
            sample.theme = sample.theme == "dark" ? "light" : "dark"
          } label: {
            Label(
              sample.theme.capitalized,
              systemImage: sample.theme == "dark" ? "moon.fill" : "sun.max.fill"
            )
            .font(.subheadline.weight(.medium))
          }.buttonStyle(.glass)
        }
        Spacer(minLength: 0)
        caption("Apple", "SwiftUI  ·  iOS " + UIDevice.current.systemVersion)
        Color.clear.frame(width: width, height: height)
          .background { backdrop(sample.bg) }
          .overlay { control }
          .overlay {
            if paired && ["Segmented", "Feed", "Inline"].contains(sample.kind) {
              DragOverlay(probe: probe).allowsHitTesting(false)
            }
          }
          .clipShape(.rect(cornerRadius: 20))
        Spacer(minLength: 0)
        caption(
          sample.buttonGlass && ["Segmented", "Feed"].contains(sample.kind)
            ? "Nsketch · Button glass" : "Nsketch Glass", status)
        SDKPanel(sample: $sample, status: $status, probe: probe)
          .frame(width: width, height: height)
          .clipShape(.rect(cornerRadius: 20))
        Spacer(minLength: 0)
        if !["Clear", "Inline", "Slider", "Switch"].contains(sample.kind) {
          HStack {
            Text("SDK tint").font(.subheadline.weight(.medium))
            Slider(value: $sample.amount, in: 0...1, step: 0.01).accessibilityLabel(
              "SDK glass tint")
            Button {
              sample.amount = 0.5
            } label: {
              Text(
                sample.amount == 0.5
                  ? "Default" : sample.amount.formatted(.percent.precision(.fractionLength(0)))
              )
              .font(.subheadline.monospacedDigit()).frame(width: 58)
            }.accessibilityLabel("Reset SDK tint")
          }
        }
        HStack(spacing: 0) {
          ForEach(backgrounds, id: \.self) { name in
            Button {
              sample.bg = name
            } label: {
              ZStack {
                if name == "video" {
                  Color.indigo
                  Image(systemName: "play.fill").foregroundStyle(.white).font(.caption)
                } else {
                  backdrop(name)
                }
              }.frame(width: min(30, width / 13), height: min(30, width / 13))
                .clipShape(.circle).overlay(Circle().stroke(Color.secondary.opacity(0.32)))
                .padding(3).overlay(
                  Circle().stroke(name == sample.bg ? Color.primary : .clear, lineWidth: 2))
            }.buttonStyle(.plain).accessibilityLabel(name).frame(maxWidth: .infinity)
          }
        }
      }
      .frame(width: width).frame(maxWidth: .infinity).padding(.vertical, 8)
    }
    .background(Color(uiColor: .systemGroupedBackground))
    .preferredColorScheme(sample.theme == "dark" ? .dark : .light)
    .onChange(of: sample.kind) { _, value in sample.selection = value == "Feed" ? 0 : 1 }
  }
}
