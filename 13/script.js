let img = document.querySelector('img')
let h4 = document.querySelector('h4')
let a = document.querySelector('a')
let html = document.querySelector('html')

img.addEventListener('contextmenu', (e) => {
    e.preventDefault()
})
img.addEventListener('mousedown', (e) => {
    e.preventDefault()
})


// confirm("hammasi yaxshimisi")
// prompt("ixtiyoriy malumot")
// alert("Malumot")

a.addEventListener('click', (e) => {
    if (!confirm("Siz shu saytga o'tmoqchimisiz")) {
        e.preventDefault()
    }
})

html.addEventListener('contextmenu', (e) => {
    e.preventDefault()
})

window.addEventListener('keydown', (e) => {
    console.log(e.key);
    console.log(e.code);
    console.log(e.keyCode);
    if (e.keyCode == 13) {
        window.location.reload()
    }
    if (e.keyCode == 116) {
        e.preventDefault()
    }
    if (e.keyCode == 123) {
        e.preventDefault()
    }

    h4.textContent = h4.textContent + e.key

})

