// Prints an ebook HTML file to PDF with macOS WebKit, one page per .pg section.
// Usage: print <in.html> <out.pdf> <asset root>   Prints "overflow=…" for the build script.
import WebKit
import PDFKit
let a = CommandLine.arguments
final class Printer: NSObject, WKNavigationDelegate {
  let web = WKWebView(frame: CGRect(x: 0, y: 0, width: 576, height: 816))
  let doc = PDFDocument()
  var count = 0
  func start() {
    web.navigationDelegate = self
    web.loadFileURL(URL(fileURLWithPath: a[1]), allowingReadAccessTo: URL(fileURLWithPath: a[3]))
  }
  func webView(_ w: WKWebView, didFinish n: WKNavigation!) {
    let js = "await document.fonts.ready; await Promise.all([...document.images].map(i=>i.decode())); await new Promise(r=>setTimeout(r,300)); return [document.querySelectorAll('.pg').length, document.documentElement.dataset.overflow||'unchecked', [...document.fonts].filter(f=>f.status!='loaded').length]"
    w.callAsyncJavaScript(js, in: nil, in: .page) { r in
      switch r {
      case .success(let v):
        let l = v as! [Any]
        self.count = l[0] as! Int
        print("overflow=\(l[1]) unloadedFonts=\(l[2])")
        self.page(0)
      case .failure(let e): print("error \(e)"); exit(1)
      }
    }
  }
  func page(_ i: Int) {
    if i == count {
      doc.documentAttributes = [PDFDocumentAttribute.titleAttribute: web.title ?? "", PDFDocumentAttribute.authorAttribute: "Subash Adhikari"]
      let ok = doc.write(to: URL(fileURLWithPath: a[2]), withOptions: [.saveImagesAsJPEGOption: true, .optimizeImagesForScreenOption: false])
      exit(ok ? 0 : 1)
    }
    let c = WKPDFConfiguration()
    c.rect = CGRect(x: 0, y: 816 * i, width: 576, height: 816)
    web.createPDF(configuration: c) { r in
      switch r {
      case .success(let d):
        let p = PDFDocument(data: d)!.page(at: 0)!
        self.doc.insert(p, at: i); self.page(i + 1)
      case .failure(let e): print("error \(e)"); exit(1)
      }
    }
  }
}
NSApplication.shared.setActivationPolicy(.prohibited)
let p = Printer(); p.start()
DispatchQueue.main.asyncAfter(deadline: .now() + 50) { print("error timeout"); exit(2) }
NSApplication.shared.run()
