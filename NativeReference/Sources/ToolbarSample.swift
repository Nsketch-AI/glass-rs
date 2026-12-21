import SwiftUI

/// A picker in a bottom toolbar uses a different height and selection fill
/// from the same picker inline. Compare the two renderers on the same device.
struct ToolbarSample: View {
  @State private var sample = Sample(theme: "light", kind: "Toolbar",
    bg: Sample().bg == "video" ? "video" : "white")
  @State private var probe = TouchProbe()
  @State private var status = "Loading"

  var body: some View {
    NavigationStack {
      VStack(spacing: 14) {
        HStack {
          Text("Nsketch Glass").bold()
          Spacer()
          Text(status).font(.caption)
        }.padding(.horizontal)
        SDKPanel(sample: $sample, status: $status, probe: probe)
          .frame(height: 104)
        Spacer()
        Text("Apple · Bottom toolbar").bold().padding(.bottom, 98)
      }
      .frame(maxWidth: .infinity, maxHeight: .infinity)
      .background {
        ZStack(alignment: .bottom) {
          Color.white
          if sample.bg == "video" {
            Clip(playing: true).frame(height: 104).clipped()
          }
        }.ignoresSafeArea()
      }
      .toolbar {
        ToolbarItem(placement: .bottomBar) {
          Button("Change background", systemImage: "photo.on.rectangle.angled") {
            sample.bg = sample.bg == "video" ? "white" : "video"
          }.tint(.blue)
        }
        ToolbarSpacer(.fixed, placement: .bottomBar)
        ToolbarItem(placement: .bottomBar) {
          Picker("Period", selection: $sample.selection) {
            Text("Years").tag(0)
            Text("Months").tag(1)
            Text("All").tag(2)
          }.labelsHidden().pickerStyle(.segmented).frame(width: 260)
            .overlay { DragOverlay(probe: probe).allowsHitTesting(false) }
        }.sharedBackgroundVisibility(.hidden)
        ToolbarSpacer(.fixed, placement: .bottomBar)
        ToolbarItem(placement: .bottomBar) {
          Button("Reset", systemImage: "arrow.counterclockwise") { sample.selection = 1 }
        }
      }
    }.preferredColorScheme(.light)
  }
}
