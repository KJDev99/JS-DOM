let inputs = document.querySelectorAll('input')
let btn = document.querySelector('.btn')

btn.addEventListener('click', (e) => {
    e.preventDefault()

    inputs.forEach((el) => {
        if (el.value == '') {
            el.classList.add('error')
        } else {
            el.classList.remove('error')
        }
    })

})