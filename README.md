# Tack

A SaaS landing page with a working QR generator, examples and FAQ. Open `index.html`, paste a web address, click **Generate**, choose an ink color and download the PNG. Scan your final print to verify it points to the intended address.

## First edits

1. Replace the example link, brand and use cases in `index.html`. Each color button has a dark ink value for print contrast.
2. Adjust the hero typography, burst and ticket in `style.css`.
3. In `app.js`, customize the downloadable image size and keep the white margin intact.

The link is encoded directly on the device. Anyone with the image can read its destination. Changing a destination requires generating and printing a new code.

## Attribution

The generator uses an unmodified copy of [davidshimjs/QRCode.js](https://github.com/davidshimjs/qrcodejs/tree/04f46c6a0708418cb7b96fc563eacae0fbf77674), including Kazuhiko Arase’s QR code algorithm. Retain the [MIT license](vendor/LICENSE) and source comments when redistributing.
