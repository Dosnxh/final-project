const btn = document.getElementById ('calculate');
const num1 = document.getElementById ('num1');
const num2 = document.getElementById ('num2');
const operator = document.getElementById ('operation');
const result = document.querySelector ('.result');

btn.addEventListener('click', function() {
    if (num1 === '' || num2 === '' ){
        result.textContent = 'Введите числа!';
        return;
    }
    
    const number1 =+num1.value;
    const number2 =+num2.value;
   const op = operator.value;
   let res;
    result.classList.remove('show');
   if(op === '+') {
   res = number1 + number2;
   } else if(op === '-') {
    res = number1 - number2;
   } else if(op === '*') {
    res = number1 * number2;
   } else if (op === '/') {
    if ( number2 === 0) {
        res = 'Деление на ноль невозможно!';
    } else {
        res = (number1 / number2).toFixed(2);
    }
   }
   num1.value= '';
   num2.value= '';

    // result.classList.remove('show');
     setTimeout(function (){
        result.textContent ='Ответ: ' + res;
        result.classList.add('show')
      }, 1);
   
    
});
