const Sonic = document.querySelector('.Sonic');
const cano = document.querySelector('.cano');
let count = 0;

document.addEventListener("keydown", (e) => {
    if ((e.code === "ArrowUp") | (e.code === "Space")){
        jump();
    }
})

const jump = () => {
    Sonic.classList.add('jump');
    
    setTimeout(() => {

        Sonic.classList.remove('jump')

    }, 500);
}

const loop = setInterval(() => {

    console.log('loop')

    const canoPosition = cano.offsetLeft;
    const SonicPosition = +window.getComputedStyle(Sonic).bottom.replace('px', '');

    if (canoPosition <= 85 && canoPosition > 0 && SonicPosition < 50){
        alert(`Game Over! Sua pontuação foi: ${count}`)
        count = 0

        cano.style.animation = 'none';
        cano.style.left = `${canoPosition}px`;

        Sonic.style.animation = 'none';
        Sonic.style.bottom = `${canoPosition}px`;

        Sonic.src = 'img/Sonic Game Over.gif';
        Sonic.style.width = '175px';
        Sonic.style.marginLeft = '50px';


        clearInterval(loop)
    }
    count++;
    ScreenOrientation.innerHTML = `SCORE: $(count)`;
}, 10);

