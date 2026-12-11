package com.megadocs.reader

import expo.modules.kotlin.modules.Module
import expo.modules.kotlin.modules.ModuleDefinition

class PdfReaderModule : Module() {
  override fun definition() = ModuleDefinition {
    Name("MegaDocsPdf")
    View(PdfReaderView::class) {
      Events("onReaderState")
      Prop("source") { view: PdfReaderView, source: String -> view.open(source) }
      Prop("pageIndex") { view: PdfReaderView, index: Int -> view.showPage(index) }
      OnViewDestroys { view: PdfReaderView -> view.dispose() }
    }
  }
}
