package com.megadocs.reader

import android.content.Context
import android.graphics.Bitmap
import android.graphics.Canvas
import android.graphics.Color
import android.graphics.Paint
import android.graphics.RectF
import android.graphics.pdf.PdfRenderer
import android.os.ParcelFileDescriptor
import android.view.GestureDetector
import android.view.MotionEvent
import android.view.ScaleGestureDetector
import android.view.View
import expo.modules.kotlin.AppContext
import expo.modules.kotlin.viewevent.EventDispatcher
import expo.modules.kotlin.views.ExpoView
import java.io.File
import java.net.URL
import java.util.concurrent.Executors
import javax.net.ssl.HttpsURLConnection
import kotlin.math.max
import kotlin.math.min
import kotlin.math.roundToInt

// Serial access is required: PdfRenderer permits only one open page at a time.
class PdfReaderView(context: Context, appContext: AppContext) : ExpoView(context, appContext) {
  override val shouldUseAndroidLayout = true
  private val onReaderState by EventDispatcher()
  private val worker = Executors.newSingleThreadExecutor()
  private val sheet = PageCanvas(context)
  @Volatile private var generation = 0
  @Volatile private var revision = 0
  private var source = ""
  private var pageIndex = 0
  private var disposed = false
  // Only the worker thread touches the renderer and its descriptor.
  private var renderer: PdfRenderer? = null

  init {
    addView(sheet, LayoutParams(LayoutParams.MATCH_PARENT, LayoutParams.MATCH_PARENT))
  }

  fun open(url: String) {
    if (disposed || url == source) return
    source = url
    val token = ++generation
    sheet.display(null)
    worker.execute {
      renderer?.close()
      renderer = null
      if (token != generation) return@execute
      try {
        val file = File.createTempFile("megadocs-", ".pdf", context.cacheDir)
        try {
          val connection = URL(url).openConnection() as HttpsURLConnection
          try {
            connection.connectTimeout = 15000
            connection.readTimeout = 30000
            check(connection.responseCode in 200..299)
            connection.inputStream.use { input ->
              file.outputStream().use { output ->
                val buffer = ByteArray(64 * 1024)
                var received = 0L
                var lastUpdate = 0L
                val length = connection.contentLengthLong
                while (token == generation) {
                  val size = input.read(buffer)
                  if (size < 0) break
                  output.write(buffer, 0, size)
                  received += size
                  if (length > 0 && received - lastUpdate >= 512 * 1024) {
                    notify(token, mapOf("progress" to (100.0 * received / length).toInt()))
                    lastUpdate = received
                  }
                }
              }
            }
          } finally {
            connection.disconnect()
          }
          if (token != generation) return@execute
          val descriptor = ParcelFileDescriptor.open(file, ParcelFileDescriptor.MODE_READ_ONLY)
          renderer = try { PdfRenderer(descriptor) } catch (error: Exception) {
            descriptor.close()
            throw error
          }
          // The open descriptor remains readable after the temporary file is unlinked.
          post { if (generation == token) renderPage() }
        } finally {
          file.delete()
        }
      } catch (error: Exception) {
        notify(token, mapOf("error" to "Couldn’t open this PDF. Check your connection and try again."))
      }
    }
  }

  fun showPage(index: Int) {
    if (index == pageIndex) return
    pageIndex = index
    renderPage()
  }

  override fun onSizeChanged(w: Int, h: Int, oldw: Int, oldh: Int) {
    super.onSizeChanged(w, h, oldw, oldh)
    renderPage()
  }

  private fun renderPage() {
    if (disposed || width == 0 || height == 0 || source.isEmpty()) return
    val token = generation
    val request = ++revision
    val index = pageIndex
    val targetWidth = width * 2.0
    val targetHeight = height * 2.0
    worker.execute {
      if (token != generation || request != revision) return@execute
      val pdf = renderer ?: return@execute
      try {
        val bitmap = pdf.openPage(index).use { page ->
          // Limit both dimensions, including for unusually tall scans.
          val scale = min(min(targetWidth / page.width, targetHeight / page.height),
            2800.0 / max(page.width, page.height))
          Bitmap.createBitmap(max(1, (page.width * scale).roundToInt()),
            max(1, (page.height * scale).roundToInt()), Bitmap.Config.ARGB_8888).also {
            it.eraseColor(Color.WHITE)
            page.render(it, null, null, PdfRenderer.Page.RENDER_MODE_FOR_DISPLAY)
          }
        }
        val count = pdf.pageCount
        post {
          if (token == generation && request == revision) {
            sheet.display(bitmap)
            onReaderState(mapOf("pages" to count, "index" to index))
          } else bitmap.recycle()
        }
      } catch (error: Exception) {
        notify(token, mapOf("error" to "This PDF page could not be displayed."))
      }
    }
  }

  private fun notify(token: Int, state: Map<String, Any>) {
    post { if (generation == token) onReaderState(state) }
  }

  fun dispose() {
    if (disposed) return
    disposed = true
    generation++
    sheet.display(null)
    worker.execute { renderer?.close(); renderer = null }
    worker.shutdown()
  }
}

private class PageCanvas(context: Context) : View(context) {
  private var page: Bitmap? = null
  private val paint = Paint(Paint.FILTER_BITMAP_FLAG)
  private val bounds = RectF()
  private var zoom = 1f
  private var dx = 0f
  private var dy = 0f
  private val pinch = ScaleGestureDetector(context, object : ScaleGestureDetector.SimpleOnScaleGestureListener() {
    override fun onScale(detector: ScaleGestureDetector): Boolean {
      scaleTo(zoom * detector.scaleFactor, detector.focusX, detector.focusY)
      return true
    }
  })
  private val drag = GestureDetector(context, object : GestureDetector.SimpleOnGestureListener() {
    override fun onDown(e: MotionEvent) = true
    override fun onDoubleTap(e: MotionEvent): Boolean {
      scaleTo(if (zoom > 1f) 1f else 2f, e.x, e.y)
      return true
    }
    override fun onScroll(e1: MotionEvent?, e2: MotionEvent, distanceX: Float, distanceY: Float): Boolean {
      if (!pinch.isInProgress) { dx -= distanceX; dy -= distanceY; invalidate() }
      return true
    }
  })

  fun display(bitmap: Bitmap?) {
    page = bitmap
    zoom = 1f
    dx = 0f
    dy = 0f
    invalidate()
  }

  private fun scaleTo(value: Float, x: Float, y: Float) {
    val newZoom = value.coerceIn(1f, 4f)
    val ratio = newZoom / zoom
    dx = dx * ratio + (x - width / 2f) * (1f - ratio)
    dy = dy * ratio + (y - height / 2f) * (1f - ratio)
    zoom = newZoom
    invalidate()
  }

  override fun onTouchEvent(event: MotionEvent): Boolean {
    pinch.onTouchEvent(event)
    drag.onTouchEvent(event)
    return true
  }

  override fun onDraw(canvas: Canvas) {
    super.onDraw(canvas)
    val bitmap = page ?: return
    val scale = min(width.toFloat() / bitmap.width, height.toFloat() / bitmap.height) * zoom
    val w = bitmap.width * scale
    val h = bitmap.height * scale
    val limitX = max(0f, (w - width) / 2f)
    val limitY = max(0f, (h - height) / 2f)
    dx = dx.coerceIn(-limitX, limitX)
    dy = dy.coerceIn(-limitY, limitY)
    bounds.set((width - w) / 2 + dx, (height - h) / 2 + dy, (width + w) / 2 + dx, (height + h) / 2 + dy)
    canvas.drawBitmap(bitmap, null, bounds, paint)
  }
}
