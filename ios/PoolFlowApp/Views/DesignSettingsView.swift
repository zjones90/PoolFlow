import SwiftUI

struct DesignSettingsView: View {
    @Environment(\.dismiss) private var dismiss
    @State private var settings: DesignSettings
    var onSave: (DesignSettings) -> Void

    init(settings: DesignSettings, onSave: @escaping (DesignSettings) -> Void) {
        _settings = State(initialValue: settings)
        self.onSave = onSave
    }

    var body: some View {
        NavigationStack {
            Form {
                Section("Waterline") {
                    MeasurementField(title: "Tile Height", measurement: $settings.waterlineTileHeight)
                }

                Section("Coping") {
                    Picker("Profile", selection: Binding(get: { settings.copingProfile }, set: { settings.copingProfile = $0 })) {
                        ForEach(PresetLibrary.copingProfiles(), id: \.self) { profile in
                            Text(profile.name).tag(profile)
                        }
                    }
                }

                Section("Hardscape") {
                    TextField("Material", text: Binding(get: { settings.hardscape.deckingMaterial }, set: { settings.hardscape.deckingMaterial = $0 }))
                    MeasurementField(title: "Deck Width", measurement: $settings.hardscape.deckingWidth)
                    Toggle("Raised Walls", isOn: Binding(get: { settings.hardscape.includeRaisedWalls }, set: { settings.hardscape.includeRaisedWalls = $0 }))
                    if settings.hardscape.includeRaisedWalls {
                        MeasurementField(title: "Wall Height", measurement: $settings.hardscape.raisedWallHeight)
                    }
                }

                Section("Landscaping") {
                    Toggle("Beds", isOn: Binding(get: { settings.landscaping.includeBeds }, set: { settings.landscaping.includeBeds = $0 }))
                    Toggle("Lighting", isOn: Binding(get: { settings.landscaping.includeLighting }, set: { settings.landscaping.includeLighting = $0 }))
                    Toggle("Irrigation Sleeves", isOn: Binding(get: { settings.landscaping.includeIrrigationSleeves }, set: { settings.landscaping.includeIrrigationSleeves = $0 }))
                }
            }
            .navigationTitle("Design Settings")
            .toolbar {
                ToolbarItem(placement: .confirmationAction) {
                    Button("Save") {
                        onSave(settings)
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

struct MeasurementField: View {
    let title: String
    @Binding var measurement: Measurement<UnitLength>
    @State private var value: String = ""
    @State private var selectedUnit: LengthUnit

    init(title: String, measurement: Binding<Measurement<UnitLength>>) {
        self.title = title
        self._measurement = measurement
        let currentUnit = LengthUnit(unit: measurement.wrappedValue.unit)
        _selectedUnit = State(initialValue: currentUnit)
    }

    var body: some View {
        HStack {
            Text(title)
            Spacer()
            TextField("Value", text: Binding(
                get: {
                    if value.isEmpty {
                        return String(format: "%.1f", measurement.converted(to: selectedUnit.unit).value)
                    }
                    return value
                }, set: { newValue in
                    value = newValue
                    if let parsed = Double(newValue) {
                        let converted = Measurement(value: parsed, unit: selectedUnit.unit)
                        measurement = converted
                    }
                }
            ))
            .keyboardType(.decimalPad)
            .frame(width: 80)

            Picker("Unit", selection: $selectedUnit) {
                ForEach(LengthUnit.allCases) { unit in
                    Text(unit.rawValue).tag(unit)
                }
            }
            .pickerStyle(.segmented)
            .frame(width: 140)
            .onChange(of: selectedUnit) { _, newUnit in
                measurement = measurement.converted(to: newUnit.unit)
                value = String(format: "%.1f", measurement.value)
            }
        }
    }
}

enum LengthUnit: String, CaseIterable, Identifiable {
    case inches = "in"
    case feet = "ft"

    var id: String { rawValue }

    var unit: UnitLength {
        switch self {
        case .inches: return .inches
        case .feet: return .feet
        }
    }

    init(unit: UnitLength) {
        if unit == .inches {
            self = .inches
        } else {
            self = .feet
        }
    }
}
