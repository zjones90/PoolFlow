import SwiftUI
import RealityKit
import PencilKit

struct DesignWorkspaceView: View {
    @StateObject var viewModel: DesignViewModel
    let onCommit: (PoolDesign) -> Void
    @State private var showingSettings = false
    @State private var showingDepthProfile = false
    @State private var isExporting = false

    init(viewModel: DesignViewModel, onCommit: @escaping (PoolDesign) -> Void) {
        _viewModel = StateObject(wrappedValue: viewModel)
        self.onCommit = onCommit
    }

    var body: some View {
        VStack(spacing: 0) {
            CanvasToolbar(viewModel: viewModel, onExport: exportMeasurements)
            Divider()
            GeometryReader { proxy in
                HStack(spacing: 0) {
                    DesignCanvasView(viewModel: viewModel)
                        .frame(width: proxy.size.width * 0.6)
                    Divider()
                    DepthAnd3DPreview(viewModel: viewModel)
                        .frame(width: proxy.size.width * 0.4)
                }
            }
        }
        .toolbar {
            ToolbarItemGroup(placement: .bottomBar) {
                Button("Depth Profile") { showingDepthProfile.toggle() }
                Button("Settings") { showingSettings.toggle() }
                Spacer()
                Button("Done") {
                    onCommit(viewModel.design)
                }
            }
        }
        .sheet(isPresented: $showingSettings) {
            DesignSettingsView(settings: viewModel.design.settings) { newSettings in
                viewModel.updateSettings(newSettings)
                onCommit(viewModel.design)
            }
        }
        .sheet(isPresented: $showingDepthProfile) {
            DepthProfileEditor(profile: viewModel.design.depthProfile) { newProfile in
                viewModel.updateDepthProfile(newProfile)
                onCommit(viewModel.design)
            }
        }
        .sheet(isPresented: $isExporting) {
            MeasurementExportView(design: viewModel.design)
        }
    }

    private func exportMeasurements() {
        isExporting = true
    }
}

struct CanvasToolbar: View {
    @ObservedObject var viewModel: DesignViewModel
    let onExport: () -> Void

    var body: some View {
        HStack {
            Button {
                viewModel.addSegment(kind: .line, from: SIMD2<Double>(0, 0), to: SIMD2<Double>(10, 0))
            } label: {
                Label("Line", systemImage: "line.diagonal")
            }

            Button {
                viewModel.addSegment(kind: .arc, from: SIMD2<Double>(0, 0), to: SIMD2<Double>(10, 10), controlPoint: SIMD2<Double>(5, 15))
            } label: {
                Label("Arc", systemImage: "circle")
            }

            Button(role: .destructive) {
                viewModel.removeSelectedSegment()
            } label: {
                Label("Delete", systemImage: "trash")
            }
            .disabled(viewModel.selectedSegmentID == nil)

            Spacer()

            Button(action: onExport) {
                Label("Export", systemImage: "square.and.arrow.up")
            }
        }
        .padding(.horizontal)
        .padding(.vertical, 8)
        .background(.thinMaterial)
    }
}

struct DepthAnd3DPreview: View {
    @ObservedObject var viewModel: DesignViewModel

    var body: some View {
        VStack(alignment: .leading) {
            Text("Depth Profile")
                .font(.headline)
            DepthProfileChart(profile: viewModel.design.depthProfile)
                .frame(height: 160)
                .padding(.bottom)

            Text("3D Preview")
                .font(.headline)
            if #available(iOS 17.0, *) {
                RealityView { content in
                    let entity = try? await PoolExtruder.scene(for: viewModel.design)
                    if let entity {
                        content.add(entity)
                    }
                }
                .frame(minHeight: 260)
                .cornerRadius(12)
                .padding(.trailing)
            } else {
                RoundedRectangle(cornerRadius: 12)
                    .fill(Color.gray.opacity(0.2))
                    .overlay {
                        Text("3D preview requires iPadOS 17")
                            .multilineTextAlignment(.center)
                            .padding()
                    }
                    .frame(minHeight: 260)
                    .padding(.trailing)
            }
        }
        .padding()
    }
}
