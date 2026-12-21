import SwiftUI

// Keep the system accent, text colors and selection fills untouched here.
// Match the four-section playground so each native tab has an SDK counterpart.
struct SelectionSamples: View {
  let theme: String
  @State private var period = 1
  @State private var section = 0
  private let night = UIImage(contentsOfFile: resource("photo-night.webp").path)

  var body: some View {
    TabView(selection: $section) {
      Tab("Home", systemImage: "house", value: 0) { controls }
      Tab("Search", systemImage: "magnifyingglass", value: 1) { controls }
      Tab("Library", systemImage: "books.vertical", value: 2) { controls }
      Tab("Settings", systemImage: "gearshape", value: 3) { controls }
    }
    .preferredColorScheme(theme == "dark" ? .dark : .light)
  }

  private var controls: some View {
    Color.clear
      .background {
        if let night {
          Image(uiImage: night).resizable().scaledToFill()
        }
      }
      .overlay {
        VStack(spacing: 48) {
          picker("Inline")
          picker("Regular glass").glassEffect(.regular, in: .capsule)
        }
      }
      .ignoresSafeArea()
  }

  private func picker(_ label: String) -> some View {
    Picker(label, selection: $period) {
      Text("Day").tag(0)
      Text("Week").tag(1)
      Text("Month").tag(2)
    }
    .labelsHidden()
    .pickerStyle(.segmented)
    .frame(width: 240)
  }
}
