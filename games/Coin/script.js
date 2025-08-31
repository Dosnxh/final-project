const coinImg = document.getElementById(`coin`);
const btnFlip = document.querySelector(`button`);
const coin = [`орел`,`решка`];

function flipcoin (array){
   return array [Math.floor(Math.random() * array.length)];
}

btnFlip.addEventListener(`click`, ()=> {
    let result = flipcoin(coin);
    if(result === 'орел'){
        setTimeout(()=>{
            coinImg.src = 'images/headik.jpg';
        }, 1000);
        coinImg.classList.toggle('rotate');
    } else if (result=== 'решка') {
        setTimeout(()=>{
            coinImg.src = 'images/TAILL.jpg';
        }, 1000);
        coinImg.classList.toggle('rotate');
    }

});

