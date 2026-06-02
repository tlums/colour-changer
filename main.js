

const btnColor = document.querySelector("#btn-color");

btnColor.addEventListener('click', randomColor)

function randomColor() {
    const color1 = Math.floor(Math.random() * 256);
    const color2 = Math.floor(Math.random() * 256);
    const color3 = Math.floor(Math.random() * 256);
    
    const color = `rgb(${color1}, ${color2}, ${color3})`
    document.body.style.background = color;
}