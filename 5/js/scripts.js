let texts = document.querySelectorAll('.text')

texts.forEach((el) => {
    el.addEventListener('click', () => {
        // console.log(el.getAttribute('color'));
        el.style.color = el.getAttribute('color')
        el.style.background = el.getAttribute('data-color')
        if (el.getAttribute('a') == undefined) {
            el.textContent = "Malumot topilmadi"
        } else {
            el.textContent = el.getAttribute('a')
        }
    })
});