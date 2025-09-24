let items = document.querySelectorAll('.item')

items.forEach(item => {
    item.addEventListener('click', () => {
        item.classList.add('opacity')
    })
})

window.addEventListener('keydown', (e) => {
    items.forEach((item) => {
        if (e.key == item.textContent) {
            item.classList.toggle('opacity')
        }
    })
})