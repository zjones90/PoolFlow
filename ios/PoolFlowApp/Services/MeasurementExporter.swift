import Foundation
import SwiftUI
import UIKit

@MainActor
final class MeasurementExporter {
    func export(design: PoolDesign, includePricing: Bool) {
        let csv = csvContent(for: design, includePricing: includePricing)
        let fileName = "\(design.name.replacingOccurrences(of: " ", with: "_"))_measurements.csv"
        let tempURL = FileManager.default.temporaryDirectory.appendingPathComponent(fileName)
        do {
            try csv.write(to: tempURL, atomically: true, encoding: .utf8)
            let activity = UIActivityViewController(activityItems: [tempURL], applicationActivities: nil)
            UIApplication.shared.firstKeyWindow?.rootViewController?.present(activity, animated: true)
        } catch {
            print("Failed to export measurements: \(error)")
        }
    }

    private func csvContent(for design: PoolDesign, includePricing: Bool) -> String {
        var rows = ["Label,Length (ft)"]
        if includePricing {
            rows[0] += ",Cost"
        }
        for segment in design.segments {
            let label = segment.metadata.measurementLabel.isEmpty ? "Segment" : segment.metadata.measurementLabel
            let length = segment.length
            var row = "\(label),\(String(format: "%.2f", length))"
            if includePricing {
                row += ",\(String(format: "%.2f", CostEstimator.estimateCost(for: segment)))"
            }
            rows.append(row)
        }
        return rows.joined(separator: "\n")
    }
}

enum CostEstimator {
    static func estimateCost(for segment: PoolSegment) -> Double {
        let unitCost: Double
        switch segment.metadata.finish {
        case .plaster: unitCost = 12.0
        case .pebble: unitCost = 18.0
        case .quartz: unitCost = 15.0
        case .tile: unitCost = 24.0
        }
        return segment.length * unitCost
    }
}

private extension UIApplication {
    var firstKeyWindow: UIWindow? {
        connectedScenes
            .compactMap { $0 as? UIWindowScene }
            .flatMap { $0.windows }
            .first { $0.isKeyWindow }
    }
}
