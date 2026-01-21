const button = document.querySelector('button') // start
const h1 = document.querySelector('h1')
const btn = document.querySelector('.btn') // pause

let son = 0;
let interval = null;

button.addEventListener('click', () => {
  if(interval === null) {
    interval = setInterval(()  => {
      son++
      h1.textContent = son
    },1000)
  }
})

btn.addEventListener('click',() => {
  clearInterval(interval)
  interval = null
})