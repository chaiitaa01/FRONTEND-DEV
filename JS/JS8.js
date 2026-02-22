// Q1
let arr = [1,2,3,4,5];

const square =  arr.map( (num) => num * num);
console.log(square);

let sum = square.reduce( (acc ,cur) => acc + cur ,0);

let avg = sum / arr.length;
console.log(avg);

// Q2
let numbers = [1,2,3,4,5];
console.log(numbers.map((number) => number + 5));

// Q3
let str = ["chaitanya" ,"prathamesh" , "kaveri" ,"sonali" ,"manasi","varhsa","alfiya"];
console.log(str.map( (str) => str.toUpperCase()));

// Q4
const doubleAndReturnsArgs = (array , ...args) => [
    ...array,
    ...args.map( (v) => v * 2),
];

doubleAndReturnsArgs( [1,2,3] ,5 ,6);
doubleAndReturnsArgs( [3] ,12 ,4);

// Q5
const mergeObjects = ( obj1 ,obj2) => ( { ...obj1 , ...obj2});
mergeObjects({a: 2, b: 4} , { c: 6, d: 8});