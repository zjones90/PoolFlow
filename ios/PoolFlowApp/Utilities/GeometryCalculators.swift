import Foundation
import simd

enum PolygonAreaCalculator {
    static func area(of segments: [PoolSegment]) -> Double {
        guard segments.count > 1, let first = segments.first else { return 0 }
        var points: [SIMD2<Double>] = [first.startPoint]
        for segment in segments {
            points.append(segment.endPoint)
        }
        points.append(first.startPoint)
        guard points.count > 2 else { return 0 }
        var area = 0.0
        for i in 0..<(points.count - 1) {
            let p1 = points[i]
            let p2 = points[i + 1]
            area += (p1.x * p2.y) - (p2.x * p1.y)
        }
        return abs(area) / 2.0
    }
}

enum ArcLengthCalculator {
    static func length(from start: SIMD2<Double>, through control: SIMD2<Double>, to end: SIMD2<Double>, samples: Int = 32) -> Double {
        guard samples > 1 else { return simd_distance(start, end) }
        var length = 0.0
        var previous = start
        let step = 1.0 / Double(samples)
        for index in 1...samples {
            let t = Double(index) * step
            let point = quadraticBezierPoint(t: t, p0: start, p1: control, p2: end)
            length += simd_distance(previous, point)
            previous = point
        }
        return length
    }

    private static func quadraticBezierPoint(t: Double, p0: SIMD2<Double>, p1: SIMD2<Double>, p2: SIMD2<Double>) -> SIMD2<Double> {
        let u = 1.0 - t
        let tt = t * t
        let uu = u * u
        let p = uu * p0 + 2.0 * u * t * p1 + tt * p2
        return p
    }
}
