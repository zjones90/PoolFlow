import SwiftUI

struct ProjectBrowserView: View {
    @EnvironmentObject private var store: ProjectStore
    @State private var showingNewProjectSheet = false
    @State private var newProjectName = "New Design"

    var body: some View {
        NavigationSplitView {
            List(selection: $store.selectedProjectID) {
                ForEach(store.projects) { project in
                    NavigationLink(tag: project.id, selection: $store.selectedProjectID) {
                        VStack(alignment: .leading) {
                            Text(project.name)
                                .font(.headline)
                            Text(project.updatedAt, style: .date)
                                .font(.caption)
                                .foregroundStyle(.secondary)
                        }
                    } label: {
                        VStack(alignment: .leading) {
                            Text(project.name)
                                .font(.headline)
                            Text(project.updatedAt, style: .date)
                                .font(.caption)
                                .foregroundStyle(.secondary)
                        }
                    }
                }
                .onDelete(perform: deleteProjects)
            }
            .toolbar {
                ToolbarItem(placement: .primaryAction) {
                    Button {
                        showingNewProjectSheet = true
                    } label: {
                        Label("New Design", systemImage: "plus")
                    }
                }
            }
            .navigationTitle("Projects")
        } detail: {
            if let selected = store.projects.first(where: { $0.id == store.selectedProjectID }) {
                DesignWorkspaceView(viewModel: DesignViewModel(design: selected)) { updated in
                    store.update(project: updated)
                }
            } else {
                ContentUnavailableView("Select or create a design", systemImage: "scribble.variable")
            }
        }
        .sheet(isPresented: $showingNewProjectSheet) {
            NavigationStack {
                Form {
                    TextField("Design name", text: $newProjectName)
                }
                .navigationTitle("New Design")
                .toolbar {
                    ToolbarItem(placement: .confirmationAction) {
                        Button("Create") {
                            store.createNewProject(named: newProjectName)
                            showingNewProjectSheet = false
                        }
                        .disabled(newProjectName.isEmpty)
                    }
                    ToolbarItem(placement: .cancellationAction) {
                        Button("Cancel", role: .cancel) {
                            showingNewProjectSheet = false
                        }
                    }
                }
            }
            .presentationDetents([.medium])
        }
    }

    private func deleteProjects(at offsets: IndexSet) {
        offsets.map { store.projects[$0] }.forEach(store.delete)
    }
}
