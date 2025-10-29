import SwiftUI

struct MeasurementExportView: View {
    @Environment(\.dismiss) private var dismiss
    let design: PoolDesign
    @State private var includePricing = true

    var body: some View {
        NavigationStack {
            Form {
                Section("Summary") {
                    LabeledContent("Perimeter", value: Formatters.dimensionFormatter.string(from: design.perimeter))
                    LabeledContent("Surface Area", value: "\(design.surfaceArea.value, specifier: "%.1f") ft²")
                    LabeledContent("Segments", value: "\(design.segments.count)")
                }

                Section("Options") {
                    Toggle("Include pricing table", isOn: $includePricing)
                }

                Section("Preview") {
                    ScrollView(.horizontal) {
                        VStack(alignment: .leading) {
                            Text("Measurement Table")
                                .font(.headline)
                            MeasurementTable(design: design, includePricing: includePricing)
                                .padding()
                                .background(.thinMaterial, in: RoundedRectangle(cornerRadius: 12))
                        }
                    }
                }
            }
            .navigationTitle("Export")
            .toolbar {
                ToolbarItem(placement: .confirmationAction) {
                    Button("Share") {
                        export()
                    }
                }
                ToolbarItem(placement: .cancellationAction) {
                    Button("Close") {
                        dismiss()
                    }
                }
            }
        }
    }

    private func export() {
        let exporter = MeasurementExporter()
        exporter.export(design: design, includePricing: includePricing)
        dismiss()
    }
}

struct MeasurementTable: View {
    let design: PoolDesign
    let includePricing: Bool

    var body: some View {
        Grid(alignment: .leading, horizontalSpacing: 16, verticalSpacing: 8) {
            GridRow {
                Text("Label").bold()
                Text("Length").bold()
                if includePricing { Text("Cost").bold() }
            }
            ForEach(design.segments) { segment in
                GridRow {
                    Text(segment.metadata.measurementLabel.isEmpty ? "Segment" : segment.metadata.measurementLabel)
                    Text(Formatters.dimensionFormatter.string(from: Measurement(value: segment.length, unit: .feet)))
                    if includePricing {
                        Text("$\(CostEstimator.estimateCost(for: segment), specifier: "%.0f")")
                    }
                }
            }
        }
    }
}
