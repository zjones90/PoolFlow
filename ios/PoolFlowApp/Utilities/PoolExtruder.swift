import Foundation
import RealityKit
import simd

enum PoolExtruder {
    static func scene(for design: PoolDesign) async throws -> Entity {
        let root = Entity()
        let mesh = try await meshForShell(segments: design.segments, depthProfile: design.depthProfile)
        let material = SimpleMaterial(color: .init(red: 0.2, green: 0.5, blue: 0.8, alpha: 0.9), isMetallic: false)
        let model = ModelEntity(mesh: mesh, materials: [material])
        root.addChild(model)
        return root
    }

    private static func meshForShell(segments: [PoolSegment], depthProfile: DepthProfile) async throws -> MeshResource {
        var positions: [SIMD3<Float>] = []
        var indices: [UInt32] = []

        let height: Float = Float(depthProfile.sections.map { $0.deepDepth.converted(to: .feet).value }.max() ?? 6)

        for segment in segments {
            let start = SIMD3<Float>(Float(segment.startPoint.x), 0, Float(segment.startPoint.y))
            let end = SIMD3<Float>(Float(segment.endPoint.x), 0, Float(segment.endPoint.y))
            positions.append(start)
            positions.append(start - SIMD3<Float>(0, height, 0))
            positions.append(end - SIMD3<Float>(0, height, 0))
            positions.append(end)

            let baseIndex = UInt32(positions.count - 4)
            indices.append(contentsOf: [baseIndex, baseIndex + 1, baseIndex + 2, baseIndex, baseIndex + 2, baseIndex + 3])
        }

        let descriptor = MeshDescriptor(name: "PoolShell")
        descriptor.positions = MeshBuffers.Positions(positions)
        descriptor.primitives = .triangles(indices)
        descriptor.normals = .perVertex(calculateNormals(positions: positions, indices: indices))
        return try MeshResource.generate(from: [descriptor])
    }

    private static func calculateNormals(positions: [SIMD3<Float>], indices: [UInt32]) -> [SIMD3<Float>] {
        var normals = Array(repeating: SIMD3<Float>(0, 0, 0), count: positions.count)
        for triangle in stride(from: 0, to: indices.count, by: 3) {
            let i0 = Int(indices[triangle])
            let i1 = Int(indices[triangle + 1])
            let i2 = Int(indices[triangle + 2])
            let v0 = positions[i0]
            let v1 = positions[i1]
            let v2 = positions[i2]
            let normal = simd_normalize(simd_cross(v1 - v0, v2 - v0))
            normals[i0] += normal
            normals[i1] += normal
            normals[i2] += normal
        }
        return normals.map { simd_normalize($0) }
    }
}
