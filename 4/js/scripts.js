function RandomNumber(min = 0, max = 255) {
    return Math.floor(Math.random() * (max - min + 1) + min)
}

function RandomColor() {
    return `rgb(${RandomNumber()}, ${RandomNumber()}, ${RandomNumber()})`
}

let texts = document.querySelectorAll('.text')

// console.log(texts);

texts.forEach((text, index) => {
    console.log(text);

    text.addEventListener('mouseover', () => {
        text.style.color = RandomColor()
        text.style.background = RandomColor()
        text.textContent = 'MONDAY ' + (index + 1)
    })

})
