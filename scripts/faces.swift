// Finds faces in each image with Apple's Vision framework (on-device).
// Usage: swift scripts/faces.swift <image> [<image> ...]
// Prints one JSON object per line: {"file", "faces": [{x,y,w,h}], "people": [{x, y(top), w, h}]} with
// coordinates as fractions of the image, origin top-left (CSS object-position friendly).
import Foundation
import Vision
import ImageIO

for path in CommandLine.arguments.dropFirst() {
    let url = URL(fileURLWithPath: path)
    guard let src = CGImageSourceCreateWithURL(url as CFURL, nil),
          let img = CGImageSourceCreateImageAtIndex(src, 0, nil) else {
        print("{\"file\":\"\(path)\",\"faces\":[]}")
        continue
    }
    let req = VNDetectFaceRectanglesRequest()
    let body = VNDetectHumanRectanglesRequest()
    body.upperBodyOnly = false
    let handler = VNImageRequestHandler(cgImage: img, options: [:])
    try? handler.perform([req, body])
    let faces = (req.results ?? []).map { f -> String in
        let b = f.boundingBox  // normalised, origin bottom-left
        return String(format: "{\"x\":%.4f,\"y\":%.4f,\"w\":%.4f,\"h\":%.4f}", b.midX, 1 - b.midY, b.width, b.height)
    }
    // whole people, as a fallback when a face is turned away or too small
    let people = (body.results ?? []).map { p -> String in
        let b = p.boundingBox
        return String(format: "{\"x\":%.4f,\"y\":%.4f,\"w\":%.4f,\"h\":%.4f}", b.midX, 1 - b.maxY, b.width, b.height)
    }
    print("{\"file\":\"\(path)\",\"faces\":[\(faces.joined(separator: ","))],\"people\":[\(people.joined(separator: ","))]}")
}
