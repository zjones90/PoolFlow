import SwiftUI

@main
struct PoolFlowApp: App {
    @StateObject private var projectStore = ProjectStore()

    var body: some Scene {
        WindowGroup {
            ProjectBrowserView()
                .environmentObject(projectStore)
        }
        .commands {
            SidebarCommands()
        }
    }
}
