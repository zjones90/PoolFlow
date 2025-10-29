import Foundation
import simd
import SwiftUI

@MainActor
final class DesignViewModel: ObservableObject {
    @Published var design: PoolDesign
    @Published var measurementOverlays: [MeasurementOverlay] = []
    @Published var selectedSegmentID: PoolSegment.ID?
    @Published var showDepthProfileEditor = false

    init(design: PoolDesign) {
        self.design = design
        recalculateOverlays()
    }

    func updateSegment(_ segment: PoolSegment) {
        guard let index = design.segments.firstIndex(where: { $0.id == segment.id }) else { return }
        design.segments[index] = segment
        recalculateOverlays()
    }

    func addSegment(kind: PoolSegment.SegmentKind, from startPoint: SIMD2<Double>, to endPoint: SIMD2<Double>, controlPoint: SIMD2<Double>? = nil) {
        let segment = PoolSegment(kind: kind, startPoint: startPoint, endPoint: endPoint, controlPoint: controlPoint)
        design.segments.append(segment)
        selectedSegmentID = segment.id
        recalculateOverlays()
    }

    func removeSelectedSegment() {
        guard let selectedSegmentID else { return }
        design.segments.removeAll { $0.id == selectedSegmentID }
        self.selectedSegmentID = nil
        recalculateOverlays()
    }

    func recalculateOverlays() {
        measurementOverlays = design.segments.map { segment in
            MeasurementOverlay(
                id: segment.id,
                label: segment.metadata.measurementLabel.isEmpty ? Formatters.dimensionFormatter.string(from: Measurement(value: segment.length, unit: .feet)) : segment.metadata.measurementLabel,
                start: segment.startPoint,
                end: segment.endPoint
            )
        }
    }

    func updateDepthProfile(_ profile: DepthProfile) {
        design.depthProfile = profile
    }

    func updateSettings(_ settings: DesignSettings) {
        design.settings = settings
    }
}

struct MeasurementOverlay: Identifiable {
    var id: UUID
    var label: String
    var start: SIMD2<Double>
    var end: SIMD2<Double>
}

enum Formatters {
    static let dimensionFormatter: MeasurementFormatter = {
        let formatter = MeasurementFormatter()
        formatter.unitStyle = .medium
        formatter.unitOptions = .providedUnit
        formatter.locale = Locale(identifier: "en_US")
        return formatter
    }()
}
