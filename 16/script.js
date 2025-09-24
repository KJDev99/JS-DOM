let input = document.querySelector('input')
let show = document.querySelector('.show')
let hide = document.querySelector('.hide')

show.addEventListener('click', () => {
    input.type = 'text'
})
hide.addEventListener('click', () => {
    input.type = 'password'
})