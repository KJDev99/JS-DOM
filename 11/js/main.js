let plus = document.querySelectorAll('.plus')
let minus = document.querySelectorAll('.minus')
let num = document.querySelectorAll('.num')
let cart = document.querySelectorAll('.cart')
let total = document.querySelector('.total b')
let buyModal = document.querySelector('.btn')
let modal = document.querySelector('.modal')
let close = document.querySelector('.close')
let cartTitle = document.querySelectorAll('.cart-title')
let narx = document.querySelectorAll('.narx')
let modalTitle = document.querySelectorAll('.narx p')
let modalPrice = document.querySelectorAll('.narx span')
let AllPrice = document.querySelector('.summ span')
let buyyy = document.querySelector('.buyyy')


cart.forEach((el, i) => {
    plus[i].addEventListener('click', () => {
        num[i].textContent = +num[i].textContent + 1
        minus[i].classList.remove('opacity')

        total.textContent = +total.textContent + +cart[i].getAttribute('data-price')
        narx[i].style.display = 'flex'
        modalTitle[i].textContent = cartTitle[i].textContent
        modalPrice[i].textContent = num[i].textContent * cart[i].getAttribute('data-price') + "$"

    })

    minus[i].addEventListener('click', () => {
        if (num[i].textContent == 1) {
            minus[i].classList.add('opacity')
            narx[i].style.display = 'none'
        }
        if (num[i].textContent == 0) return false
        num[i].textContent = +num[i].textContent - 1
        total.textContent = total.textContent - cart[i].getAttribute('data-price')
        modalPrice[i].textContent = num[i].textContent * cart[i].getAttribute('data-price') + "$"
    })

})

buyModal.addEventListener('click', () => {
    modal.classList.add('active')
    AllPrice.textContent = total.textContent + " $"
})
close.addEventListener('click', () => {
    modal.classList.remove('active')
})

buyyy.addEventListener('click', () => {
    location.reload()
})