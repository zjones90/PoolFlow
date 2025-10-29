import Foundation
import simd

enum PresetLibrary {
    static func defaultShellSegments() -> [PoolSegment] {
        [
            PoolSegment(kind: .line, startPoint: SIMD2<Double>(0, 0), endPoint: SIMD2<Double>(20, 0), thickness: 6.0),
            PoolSegment(kind: .arc, startPoint: SIMD2<Double>(20, 0), endPoint: SIMD2<Double>(20, 12), controlPoint: SIMD2<Double>(26, 6), thickness: 6.0),
            PoolSegment(kind: .line, startPoint: SIMD2<Double>(20, 12), endPoint: SIMD2<Double>(0, 12), thickness: 6.0),
            PoolSegment(kind: .arc, startPoint: SIMD2<Double>(0, 12), endPoint: SIMD2<Double>(0, 0), controlPoint: SIMD2<Double>(-6, 6), thickness: 6.0)
        ]
    }

    static func defaultDepthProfiles() -> [DepthProfile] {
        [DepthProfile.defaultProfile]
    }

    static func copingProfiles() -> [CopingProfile] {
        [.standardBullnose]
    }
}
