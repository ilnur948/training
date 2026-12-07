const button = document.querySelector('button');
const output = dcoument.querySelector('#output');
let counter = 0;
button.addEventListener('click', (event) =>{
  counter +=1;
  output.textContent = `Кнопка нажата ${counter} раз`;
});
