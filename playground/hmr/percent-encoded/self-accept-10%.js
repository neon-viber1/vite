export const msg = 'percent 1'

document.querySelector('.percent-encoded-self-accept').textContent = msg

if (import.meta.hot) {
  import.meta.hot.accept()
}
