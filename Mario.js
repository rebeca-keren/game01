const Mario = document.querySelector('.Mario');
const cano = document.querySelector('.cano');
let count = 0;

document.addEventListener("keydown", (e) => {
    if ((e.code === "ArrowUp") | (e.code === "Space")){
        jump();
    }
})

const jump = () => {
    Mario.classList.add('jump');
    
    setTimeout(() => {

        Mario.classList.remove('jump')

    }, 500);
}

const loop = setInterval(() => {

    console.log('loop')

    const canoPosition = cano.offsetLeft;
    const MarioPosition = +window.getComputedStyle(Mario).bottom.replace('px', '');

    if (canoPosition <= 95 && canoPosition > 0 && MarioPosition < 75){
        alert(`Game Over! Sua pontuação foi: ${count}`)
        count = 0

        
        
        cano.style.animation = 'none';
        cano.style.left = `${canoPosition}px`;

        Mario.style.animation = 'none';
        Mario.style.bottom = `${canoPosition}px`;

        Mario.src = 'img/Mario Game Over.gif';
        Mario.style.width = '130px';
        Mario.style.marginLeft = '50px';


        clearInterval(loop)
    }
    count++;
    ScreenOrientation.innerHTML = `SCORE: $(count)`;

}, 10);
