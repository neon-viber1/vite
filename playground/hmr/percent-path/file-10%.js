export const msg = 'initial'
document.querySelector('.percent-path').textContent = msg

if (import.meta.hot) {
  import.meta.hot.accept()
}
