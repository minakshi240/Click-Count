const minusBtn = document.querySelector('.decrement');
const plusBtn = document.querySelector('.increment'); 
const count = document.querySelector('.count'); 
const changeBy = document.querySelector('.changeBy');
const reset = document.querySelector('.reset');

plusBtn.addEventListener('click', () => {
    const countValue = parseInt(count.innerText)
    const changeByValue = parseInt(changeBy.value)
    count.innerText = countValue + changeByValue;

});

minusBtn.addEventListener('click', () => {
    const countValue = parseInt(count.innerText)
    const changeByValue = parseInt(changeBy.value)
    count.innerText = countValue - changeByValue;
});

reset.addEventListener('click', () => {
    count.innerText = 0;
});