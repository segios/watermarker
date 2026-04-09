# Watermark Studio

Small browser-only web app for adding text watermarks to photos and PDFs.

## Features

* Upload an image locally in the browser
* Upload a PDF and export a watermarked PDF in the browser
* Apply watermark presets
* Edit text, font, color, opacity, size, spacing, angle, and margin
* Toggle bold, italic, uppercase, underline, shadow, outline, and repeated tiling
* Export the result as PNG
* Export a watermarked PDF after rendering each page in the browser
* Works offline, including PDF watermarking, using vendored browser libraries in `vendor/` (`pdf-lib`, `pdf.js`, and `pdf.worker`)

## Run

Open [index.html](.\\\\index.html) in a browser.

If your browser blocks direct file access features, serve the folder with any static file server and open the local URL instead.
