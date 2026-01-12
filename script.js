let list = document.querySelectorAll('.item')
let next = document.getElementById('next')
let prev = document.getElementById('prev')
let count = list.length
let active = 0


let favicon = document.getElementById('favicon')

const updateFavicon = (index) => {
    const currentId = list[index].id
    favicon.href = `./img/favicon-${currentId}.png`
};


next.onclick = () => {
  let activeOld = document.querySelector('.active')
  activeOld.classList.remove('active')

  active = active >= count - 1 ? 0 : active + 1
  list[active].classList.add('active')

  updateFavicon(active)
}

prev.onclick = () => {
  let activeOld = document.querySelector('.active')
  activeOld.classList.remove('active')

  active = active <= 0 ? count - 1 : active - 1
  list[active].classList.add('active')

  updateFavicon(active)
}
