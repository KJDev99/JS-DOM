let num1 = document.querySelector('.num1')
let num2 = document.querySelector('.num2')
let select = document.querySelector('select')
let btn = document.querySelector('.btn')
let res = document.querySelector('.res')

btn.addEventListener('click', () => { Result() })
num1.addEventListener('input', () => { Result() })
num2.addEventListener('input', () => { Result() })
select.addEventListener('input', () => { Result() })

function Result() {
    switch (select.value) {
        case 'sum': res.textContent = +num1.value + +num2.value; break;
        case 'sub': res.textContent = +num1.value - +num2.value; break;
        case 'mul': res.textContent = +num1.value * +num2.value; break;
        case 'div': res.textContent = +num1.value / +num2.value; break;
    }
}