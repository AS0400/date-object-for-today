let today = new Date();
let date = today.toISOString();
let year = date.slice(0,4);
let month = date.slice(5,7);
let day = date.slice(8,10);

console.log(year);
console.log(month);
console.log(day);