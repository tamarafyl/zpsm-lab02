
const _ = require('lodash'); 


const numbers = [10, 20, 30, 40, 50];


const average = _.mean(numbers);
const minValue = _.min(numbers);
const maxValue = _.max(numbers);


console.log('Tablica:', numbers);
console.log('Średnia:', average);

console.log('Wartość minimalna:', minValue);
console.log('Wartość maksymalna:', maxValue);
