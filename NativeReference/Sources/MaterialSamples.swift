import SwiftUI

// A native reference card for spotting a second fill from UISegmentedControl.
// The exact same backing color runs under each control in a row.
struct MaterialSamples: View {
  @State private var selection = 1
  let theme: String
  let steps: [Double] = [0, 0.08, 0.16, 0.25, 0.5, 0.75, 1]
  var body: some View {
    GeometryReader { proxy in
      VStack(spacing: 0) {
        Text("Picker + glass          Glass       Button").font(.caption).frame(height: 54)
        ForEach(steps, id: \.self) { step in
          let color = Color(.sRGB, white: step, opacity: 1)
          ZStack(alignment: .topLeading) {
            color
            picker.glassEffect(.regular, in: .capsule).position(x: 132, y: 30)
            Color.clear.frame(width: 72, height: 32).glassEffect(.regular, in: .capsule).position(
              x: 302, y: 30)
            Button {
            } label: {
              Image(systemName: "line.3.horizontal").frame(width: 44, height: 44)
            }
            .buttonStyle(.plain).glassEffect(.regular.interactive(), in: .circle).position(
              x: 385, y: 30)
            picker.position(x: 132, y: 84)
            Text("Inline · \(Int((step * 255).rounded()))").font(.caption).foregroundStyle(
              step > 0.45 ? Color.black : Color.white
            ).position(x: 337, y: 84)
          }.frame(width: 440, height: 114).clipped()
        }
      }.frame(width: 440).position(x: proxy.size.width / 2, y: 426)
    }.ignoresSafeArea().preferredColorScheme(theme == "dark" ? .dark : .light)
  }
  var picker: some View {
    Picker("Period", selection: $selection) {
      Text("Day").tag(0)
      Text("Week").tag(1)
      Text("Month").tag(2)
    }.labelsHidden().pickerStyle(.segmented).frame(width: 240)
  }
}
