import Foundation
import simd

struct PoolDesign: Identifiable, Codable {
    var id: UUID
    var name: String
    var createdAt: Date
    var updatedAt: Date
    var segments: [PoolSegment]
    var accessories: [AccessoryItem]
    var depthProfile: DepthProfile
    var settings: DesignSettings

    init(
        id: UUID = UUID(),
        name: String = "Untitled Design",
        createdAt: Date = Date(),
        updatedAt: Date = Date(),
        segments: [PoolSegment] = [],
        accessories: [AccessoryItem] = [],
        depthProfile: DepthProfile = .defaultProfile,
        settings: DesignSettings = .default
    ) {
        self.id = id
        self.name = name
        self.createdAt = createdAt
        self.updatedAt = updatedAt
        self.segments = segments
        self.accessories = accessories
        self.depthProfile = depthProfile
        self.settings = settings
    }

    var perimeter: Measurement<UnitLength> {
        let total = segments.reduce(0.0) { partialResult, segment in
            partialResult + segment.length
        }
        return Measurement(value: total, unit: .feet)
    }

    var surfaceArea: Measurement<UnitArea> {
        let area = PolygonAreaCalculator.area(of: segments)
        return Measurement(value: area, unit: .squareFeet)
    }
}

struct PoolSegment: Identifiable, Codable {
    enum SegmentKind: String, Codable {
        case line
        case arc
    }

    var id: UUID
    var kind: SegmentKind
    var startPoint: SIMD2<Double>
    var endPoint: SIMD2<Double>
    var controlPoint: SIMD2<Double>?
    var thickness: Double
    var metadata: SegmentMetadata

    init(
        id: UUID = UUID(),
        kind: SegmentKind,
        startPoint: SIMD2<Double>,
        endPoint: SIMD2<Double>,
        controlPoint: SIMD2<Double>? = nil,
        thickness: Double = 6.0,
        metadata: SegmentMetadata = SegmentMetadata()
    ) {
        self.id = id
        self.kind = kind
        self.startPoint = startPoint
        self.endPoint = endPoint
        self.controlPoint = controlPoint
        self.thickness = thickness
        self.metadata = metadata
    }

    var length: Double {
        switch kind {
        case .line:
            simd_distance(startPoint, endPoint)
        case .arc:
            guard let controlPoint else { return simd_distance(startPoint, endPoint) }
            return ArcLengthCalculator.length(from: startPoint, through: controlPoint, to: endPoint)
        }
    }
}

struct SegmentMetadata: Codable {
    var measurementLabel: String
    var isDimensionLocked: Bool
    var finish: FinishOption

    init(measurementLabel: String = "", isDimensionLocked: Bool = false, finish: FinishOption = .plaster) {
        self.measurementLabel = measurementLabel
        self.isDimensionLocked = isDimensionLocked
        self.finish = finish
    }
}

struct DesignSettings: Codable {
    var waterlineTileHeight: Measurement<UnitLength>
    var copingProfile: CopingProfile
    var hardscape: HardscapeSettings
    var landscaping: LandscapingSettings
    var defaultCove: CoveProfile

    static let `default` = DesignSettings(
        waterlineTileHeight: Measurement(value: 6, unit: .inches),
        copingProfile: .standardBullnose,
        hardscape: .default,
        landscaping: .default,
        defaultCove: .standard
    )
}

struct AccessoryItem: Identifiable, Codable {
    var id: UUID
    var libraryID: UUID
    var name: String
    var position: SIMD2<Double>
    var rotation: Double
    var metadata: [String: String]
}

struct DepthProfile: Codable {
    struct DepthSection: Codable, Identifiable {
        var id: UUID
        var start: Double
        var end: Double
        var shallowDepth: Measurement<UnitLength>
        var deepDepth: Measurement<UnitLength>

        init(
            id: UUID = UUID(),
            start: Double,
            end: Double,
            shallowDepth: Measurement<UnitLength>,
            deepDepth: Measurement<UnitLength>
        ) {
            self.id = id
            self.start = start
            self.end = end
            self.shallowDepth = shallowDepth
            self.deepDepth = deepDepth
        }
    }

    var sections: [DepthSection]

    static let defaultProfile = DepthProfile(
        sections: [
            DepthSection(start: 0.0, end: 0.4, shallowDepth: .init(value: 3.5, unit: .feet), deepDepth: .init(value: 4.0, unit: .feet)),
            DepthSection(start: 0.4, end: 1.0, shallowDepth: .init(value: 4.0, unit: .feet), deepDepth: .init(value: 8.0, unit: .feet))
        ]
    )
}
