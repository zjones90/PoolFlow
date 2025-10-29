import SwiftUI
import PencilKit
import simd

struct DesignCanvasView: View {
    @ObservedObject var viewModel: DesignViewModel
    @State private var canvasView = PKCanvasView()
    @State private var isDrawing = false

    var body: some View {
        ZStack {
            CanvasRepresentable(canvasView: $canvasView, isDrawing: $isDrawing)
                .background(Color(uiColor: .systemBackground))
                .onAppear {
                    configureCanvas()
                }
            MeasurementOverlayView(overlays: viewModel.measurementOverlays)
        }
        .overlay(alignment: .topLeading) {
            VStack(alignment: .leading) {
                Text("Perimeter: \(Formatters.dimensionFormatter.string(from: viewModel.design.perimeter))")
                Text("Surface: \(String(format: "%.1f", viewModel.design.surfaceArea.value)) ft²")
            }
            .font(.caption)
            .padding(8)
            .background(.thinMaterial, in: RoundedRectangle(cornerRadius: 8))
            .padding()
        }
    }

    private func configureCanvas() {
        canvasView.drawingPolicy = .anyInput
        canvasView.tool = PKInkingTool(.pen, color: .systemBlue, width: 5)
    }
}

private struct CanvasRepresentable: UIViewRepresentable {
    @Binding var canvasView: PKCanvasView
    @Binding var isDrawing: Bool

    func makeUIView(context: Context) -> PKCanvasView {
        canvasView.delegate = context.coordinator
        return canvasView
    }

    func updateUIView(_ uiView: PKCanvasView, context: Context) {
        uiView.isOpaque = false
    }

    func makeCoordinator() -> Coordinator {
        Coordinator(parent: self)
    }

    final class Coordinator: NSObject, PKCanvasViewDelegate {
        var parent: CanvasRepresentable

        init(parent: CanvasRepresentable) {
            self.parent = parent
        }

        func canvasViewDrawingDidChange(_ canvasView: PKCanvasView) {
            parent.isDrawing = !canvasView.drawing.strokes.isEmpty
        }
    }
}

struct MeasurementOverlayView: View {
    var overlays: [MeasurementOverlay]

    var body: some View {
        GeometryReader { proxy in
            ForEach(overlays) { overlay in
                let start = CGPoint(x: overlay.start.x, y: overlay.start.y)
                let end = CGPoint(x: overlay.end.x, y: overlay.end.y)
                MeasurementLabel(start: start, end: end, label: overlay.label)
            }
        }
    }
}

struct MeasurementLabel: View {
    var start: CGPoint
    var end: CGPoint
    var label: String

    var body: some View {
        let midPoint = CGPoint(x: (start.x + end.x) / 2.0, y: (start.y + end.y) / 2.0)
        let angle = Angle(radians: Double(atan2(end.y - start.y, end.x - start.x)))
        return Text(label)
            .font(.caption2)
            .padding(4)
            .background(.ultraThinMaterial, in: Capsule())
            .rotationEffect(angle)
            .position(midPoint)
    }
}
