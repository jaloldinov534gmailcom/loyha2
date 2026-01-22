const h1 = document.querySelector('h1')

setInterval(() => {
  const now = new Date()

  const yil = now.getFullYear()
  const oy = String(now.getMonth() + 1).padStart(2, '0')
  const kun = String(now.getDate()).padStart(2, '0')
  const soat = String(now.getHours()).padStart(2, '0')
  const minut = String(now.getMinutes()).padStart(2, '0')
  const sekund = String(now.getSeconds()).padStart(2, '0')

  h1.textContent = `${yil}:${oy}:${kun} ${soat}:${minut}:${sekund}`
}, 1000)
