// console.log("Hello world");

// // variable
// // let const and var
// let name = "Danny"; //string
// let number = 5; // number
// let isbool = false;

// // fixed value
// const name2 = "Jateen";

// // condition
// let score = 85;

// if (score >= 90) {
//     console.log("A grade");
// } else if (score >= 80) {
//     console.log("B grade");
// } else {
//     console.log("u failed");
// }

// // loops

// // for

// for(let i = 0; i <= 5; i++)
// {
//     console.log(i);
// }

// // while
// let n = 3
// while(n < 5)
// {
//     console.log(n)
//   n++
// }

// // for of

// let colors = ["red", "green", 'blue'];

// for(let color of colors)
// {
//     console.log(color);
// }



// function greet(name){
//     //
//     console.log("Hello " + name );


// }

// const Hello = () => {
//     console.log("Hello");
// }

// function add(a,b){
//     return a + b;
// }

// console.log(add(2, 3));

let array = [1, 2, 3 ,4 ,5]

// array.forEach(num => {
//     console.log(num)
// })

let mapArray = array.map(num => num * 2);
console.log(mapArray)

let filteredArray = array.filter(num => num > 2)
console.log(filteredArray)

// if(condition){

// }else{

// }

// condition ? expressionIfTrue : expressionIfFalse

let age = 20;

const canDrink = age >= 21 ? "yes you can drink" : "no you cant drink";
console.log(canDrink);