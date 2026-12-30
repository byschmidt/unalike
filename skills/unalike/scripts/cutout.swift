// cutout.swift: takes the main object out of a photograph (macOS 14 or newer, nothing leaves the computer)
//   swift cutout.swift in.jpg out.png [more pairs …]
import AppKit
import CoreImage
import Vision

let files = Array(CommandLine.arguments.dropFirst())
guard files.count >= 2, files.count % 2 == 0 else { print("swift cutout.swift in.jpg out.png"); exit(2) }
let context = CIContext()
for i in stride(from: 0, to: files.count, by: 2) {
    let (input, output) = (URL(fileURLWithPath: files[i]), URL(fileURLWithPath: files[i + 1]))
    let handler = VNImageRequestHandler(url: input)
    let request = VNGenerateForegroundInstanceMaskRequest()
    do {
        try handler.perform([request])
        guard let result = request.results?.first else { print("nothing found in \(files[i])"); continue }
        let buffer = try result.generateMaskedImage(ofInstances: result.allInstances, from: handler, croppedToInstancesExtent: true)
        let image = CIImage(cvPixelBuffer: buffer)
        try context.writePNGRepresentation(of: image, to: output, format: .RGBA8, colorSpace: CGColorSpace(name: CGColorSpace.sRGB)!)
        print("\(files[i + 1])  \(Int(image.extent.width)) by \(Int(image.extent.height))")
    } catch { print("\(files[i]): \(error.localizedDescription)") }
}
