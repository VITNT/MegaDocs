<div align="center">

# MegaDocs

A site with exam notes and practice problems to review for khmer exams.

[![Astro](https://img.shields.io/badge/Astro-BC52EE?logo=astro&logoColor=fff)](#)

</div>

---

## Quick Start

[Click Here](megadocs.visott.com)

## Tech

Built with Astro.

## Android app

The React Native and Expo app shares the website’s exam archive and also offers Answer Keys. Students can search in Khmer or English, filter by grade or term, and read answer key PDFs inside the app. Google Docs links open in the device’s browser or Docs app.

Run the following commands from the repository root with Node 22.13+, JDK 17, the Android SDK, and a connected Android device or emulator.

```sh
cd mobile
npm ci
npm run android
```

The PDF reader uses Android’s built-in `PdfRenderer` through a local Expo module, so development requires a native Android build. PDFs download on demand into temporary app storage. Pinch or double-tap to zoom, drag to pan, and tap the page counter to jump to a page.

From `mobile/`, use `npm run apk:android` for a compact ARM64 APK or `npm run bundle:android` for a multi-architecture Android App Bundle. Release builds use Hermes, R8, and resource shrinking. The APK is generated at `mobile/android/app/build/outputs/apk/release/app-release.apk`, and the bundle at `mobile/android/app/build/outputs/bundle/release/app-release.aab`. Local builds use the Expo template’s development signing key. Configure your own upload key before publishing.
