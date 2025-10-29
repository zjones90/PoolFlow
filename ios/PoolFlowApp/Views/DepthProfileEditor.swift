import SwiftUI

struct DepthProfileEditor: View {
    @Environment(\.dismiss) private var dismiss
    @State private var profile: DepthProfile
    var onSave: (DepthProfile) -> Void

    init(profile: DepthProfile, onSave: @escaping (DepthProfile) -> Void) {
        _profile = State(initialValue: profile)
        self.onSave = onSave
    }

    var body: some View {
        NavigationStack {
            List {
                ForEach($profile.sections) { $section in
                    DepthSectionEditor(section: $section)
                }
                .onDelete { indices in
                    profile.sections.remove(atOffsets: indices)
                }
            }
            .toolbar {
                ToolbarItem(placement: .primaryAction) {
                    Button {
                        let newSection = DepthProfile.DepthSection(
                            start: 0,
                            end: 1,
                            shallowDepth: Measurement(value: 3, unit: .feet),
                            deepDepth: Measurement(value: 6, unit: .feet)
                        )
                        profile.sections.append(newSection)
                    } label: {
                        Label("Add", systemImage: "plus")
                    }
                }
            }
            .navigationTitle("Depth Profile")
            .toolbar {
                ToolbarItem(placement: .confirmationAction) {
                    Button("Save") {
                        onSave(profile)
                        dismiss()
                    }
                }
                ToolbarItem(placement: .cancellationAction) {
                    Button("Cancel", role: .cancel) {
                        dismiss()
                    }
                }
            }
        }
    }
}

struct DepthSectionEditor: View {
    @Binding var section: DepthProfile.DepthSection

    var body: some View {
        VStack(alignment: .leading, spacing: 8) {
            HStack {
                Text("Start")
                Slider(value: Binding(get: { section.start }, set: { section.start = min($0, section.end) }), in: 0...1)
                Text(String(format: "%.0f%%", section.start * 100))
            }
            HStack {
                Text("End")
                Slider(value: Binding(get: { section.end }, set: { section.end = max($0, section.start) }), in: 0...1)
                Text(String(format: "%.0f%%", section.end * 100))
            }
            MeasurementField(title: "Shallow", measurement: $section.shallowDepth)
            MeasurementField(title: "Deep", measurement: $section.deepDepth)
        }
        .padding(.vertical, 8)
    }
}

struct DepthProfileChart: View {
    var profile: DepthProfile

    var body: some View {
        GeometryReader { proxy in
            Path { path in
                guard let first = profile.sections.first else { return }
                let height = proxy.size.height
                let width = proxy.size.width

                func yPosition(for depth: Measurement<UnitLength>) -> CGFloat {
                    let feet = depth.converted(to: .feet).value
                    let maxDepth = profile.sections.map { $0.deepDepth.converted(to: .feet).value }.max() ?? 8
                    return CGFloat(feet / maxDepth) * height
                }

                path.move(to: CGPoint(x: 0, y: yPosition(for: first.shallowDepth)))

                for section in profile.sections {
                    let startX = CGFloat(section.start) * width
                    let endX = CGFloat(section.end) * width
                    path.addLine(to: CGPoint(x: startX, y: yPosition(for: section.shallowDepth)))
                    path.addLine(to: CGPoint(x: endX, y: yPosition(for: section.deepDepth)))
                }
            }
            .stroke(Color.accentColor, lineWidth: 2)
        }
    }
}
