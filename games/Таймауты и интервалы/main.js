const startBtn = document.getElementById("startBtn");
const cicrle = document.querySelector(".box");
let intervalID = null;
const step = 20;
let direction = step;

function getRandomColor () {
    const color = `hsl(${Math.random() * 360}, 50%, 50%)`;
   return color;
}

function myAnimation() {
  let pos = 0;
  if (intervalID) {
    clearInterval(intervalID);
    intervalID = null;
    cicrle.style.top = "0px";
    cicrle.style.left = "0px";
    startBtn.textContent = 'Animation';
    return;
  } 
  else {
    startBtn.textContent = 'Stop'
    intervalID = setInterval(function () {
      if (pos >= 400 ) {
        direction = -step;
        cicrle.style.backgroundColor = getRandomColor();
      }else if(pos == 0){
        direction = step;
        cicrle.style.backgroundColor = getRandomColor();
      }
      pos += direction;
      console.log (direction, pos);
      cicrle.style.top = pos + "px";
      cicrle.style.right = pos + "px";
      cicrle.style.bottom = pos + 'px';

    }, step);
  }
}

startBtn.addEventListener('click', myAnimation);