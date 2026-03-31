const Ness = document.querySelector('.Ness');
const cano = document.querySelector('.cano');
let count = 0;

document.addEventListener("keydown", (e) => {
    if ((e.code === "ArrowUp") | (e.code === "Space")){
        jump();
    }
})

const jump = () => {
    Ness.classList.add('jump');
    
    setTimeout(() => {

        Ness.classList.remove('jump')

    }, 500);
}

const loop = setInterval(() => {

    console.log('loop')

    const canoPosition = cano.offsetLeft;
    const NessPosition = +window.getComputedStyle(Ness).bottom.replace('px', '');

    if (canoPosition <= 110 && canoPosition > 0 && NessPosition < 60){
        alert(`Game Over! Sua pontuação foi: ${count}`)
        count = 0
        

        cano.style.animation = 'none';
        cano.style.left = `${canoPosition}px`;

        Ness.style.animation = 'none';
        Ness.style.bottom = `${canoPosition}px`;
        

        Ness.src = 'img/Ness Game Over.gif';
        Ness.style.width = '130px';
        Ness.style.marginLeft = '50px';


        clearInterval(loop)
        
    }
    count++;
    ScreenOrientation.innerHTML = `SCORE: $(count)`;

}, 10);
