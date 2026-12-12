const form = document.querySelector('form')
const preview = document.querySelector('#code')
const colors = document.querySelectorAll('[data-color]')
let link = document.querySelector('#url').value
let ink = colors[0].dataset.color

function render() {
  preview.replaceChildren()
  new QRCode(preview, {
    text: link,
    width: 800,
    height: 800,
    colorDark: ink,
    colorLight: '#ffffff',
    correctLevel: QRCode.CorrectLevel.M,
  })
  document.querySelector('#destination').textContent = new URL(link).host
  for (const button of colors)
    button.setAttribute('aria-pressed', String(button.dataset.color === ink))
  // Leave a white margin for camera scanners.
  const png = document.createElement('canvas')
  png.width = png.height = 1080
  const ctx = png.getContext('2d')
  ctx.fillStyle = '#fff'
  ctx.fillRect(0, 0, 1080, 1080)
  ctx.drawImage(preview.querySelector('canvas'), 140, 140)
  document.querySelector('#download').href = png.toDataURL()
}

for (const button of colors) {
  button.style.background = button.dataset.color
  button.onclick = () => {
    ink = button.dataset.color
    render()
  }
}
form.onsubmit = (event) => {
  event.preventDefault()
  const output = form.querySelector('output')
  try {
    const url = new URL(document.querySelector('#url').value)
    if (!['http:', 'https:'].includes(url.protocol) || url.href.length > 500) throw Error()
    link = url.href
    render()
    output.textContent = 'Code ready for ' + url.host
  } catch {
    output.textContent = 'Use a shorter web address beginning with https:// or http://.'
  }
}
render()
