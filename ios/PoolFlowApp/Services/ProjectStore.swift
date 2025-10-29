import Foundation
import Combine

final class ProjectStore: ObservableObject {
    @Published private(set) var projects: [PoolDesign] = []
    @Published var selectedProjectID: PoolDesign.ID?
    private let persistence: PersistenceProvider

    init(persistence: PersistenceProvider = FileSystemPersistenceProvider()) {
        self.persistence = persistence
        loadProjects()
    }

    func loadProjects() {
        do {
            projects = try persistence.load()
        } catch {
            projects = []
        }
        if selectedProjectID == nil {
            selectedProjectID = projects.first?.id
        }
    }

    func select(project: PoolDesign?) {
        selectedProjectID = project?.id
    }

    func createNewProject(named name: String) {
        var design = PoolDesign(name: name)
        design.segments = PresetLibrary.defaultShellSegments()
        design.updatedAt = Date()
        projects.append(design)
        selectedProjectID = design.id
        saveProjects()
    }

    func update(project: PoolDesign) {
        guard let index = projects.firstIndex(where: { $0.id == project.id }) else { return }
        var updated = project
        updated.updatedAt = Date()
        projects[index] = updated
        saveProjects()
    }

    func delete(project: PoolDesign) {
        projects.removeAll { $0.id == project.id }
        if selectedProjectID == project.id {
            selectedProjectID = projects.first?.id
        }
        saveProjects()
    }

    private func saveProjects() {
        do {
            try persistence.save(projects)
        } catch {
            print("Failed to save projects: \(error)")
        }
    }
}

protocol PersistenceProvider {
    func load() throws -> [PoolDesign]
    func save(_ projects: [PoolDesign]) throws
}

struct FileSystemPersistenceProvider: PersistenceProvider {
    private let decoder = JSONDecoder()
    private let encoder = JSONEncoder()
    private let fileURL: URL

    init(fileURL: URL? = nil) {
        encoder.outputFormatting = [.prettyPrinted, .sortedKeys]
        if let fileURL {
            self.fileURL = fileURL
        } else {
            let directory = FileManager.default.urls(for: .documentDirectory, in: .userDomainMask).first!
            self.fileURL = directory.appendingPathComponent("projects.json")
        }
    }

    func load() throws -> [PoolDesign] {
        guard FileManager.default.fileExists(atPath: fileURL.path) else { return [] }
        let data = try Data(contentsOf: fileURL)
        return try decoder.decode([PoolDesign].self, from: data)
    }

    func save(_ projects: [PoolDesign]) throws {
        let data = try encoder.encode(projects)
        try data.write(to: fileURL, options: .atomic)
    }
}
