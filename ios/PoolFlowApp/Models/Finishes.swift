import Foundation

enum FinishOption: String, CaseIterable, Codable, Identifiable {
    case plaster
    case pebble
    case quartz
    case tile

    var id: String { rawValue }

    var displayName: String {
        switch self {
        case .plaster: return "Plaster"
        case .pebble: return "Pebble"
        case .quartz: return "Quartz"
        case .tile: return "Tile"
        }
    }
}

struct CopingProfile: Codable, Identifiable, Hashable {
    var id: UUID
    var name: String
    var thickness: Measurement<UnitLength>
    var overhang: Measurement<UnitLength>

    static let standardBullnose = CopingProfile(
        id: UUID(),
        name: "Standard Bullnose",
        thickness: Measurement(value: 2, unit: .inches),
        overhang: Measurement(value: 1.5, unit: .inches)
    )
}

struct HardscapeSettings: Codable {
    var deckingMaterial: String
    var deckingWidth: Measurement<UnitLength>
    var includeRaisedWalls: Bool
    var raisedWallHeight: Measurement<UnitLength>

    static let `default` = HardscapeSettings(
        deckingMaterial: "Travertine",
        deckingWidth: Measurement(value: 48, unit: .inches),
        includeRaisedWalls: true,
        raisedWallHeight: Measurement(value: 18, unit: .inches)
    )
}

struct LandscapingSettings: Codable {
    var includeBeds: Bool
    var includeLighting: Bool
    var includeIrrigationSleeves: Bool

    static let `default` = LandscapingSettings(
        includeBeds: true,
        includeLighting: true,
        includeIrrigationSleeves: false
    )
}

struct CoveProfile: Codable, Identifiable {
    var id: UUID
    var name: String
    var radius: Measurement<UnitLength>

    static let standard = CoveProfile(id: UUID(), name: "Standard", radius: Measurement(value: 24, unit: .inches))
}
