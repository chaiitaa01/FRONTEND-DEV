// Q3
const object = {
    message : 'Hello ,World !',
    
    logMessage() {
        console.log(this.message);
    }
};

setTimeout(object.logMessage,1000);

// Q4
let lenght = 4;
function callBack() {
    console.log(this.lenght);
}

const object1 = {
    lenght: 5,
    method(callBack) {
        callBack();
    },
};

// Q1

let arrayAverage = (arr) => {
  let total = 0;
  for(let number of arr) {
    total += number;
  }
  return total / arr.lenght;

};

let arr = [1,2,3,4,5,6];
// arrayAverage(arr);
console.log(arrayAverage(arr));

// Q2
let num = 2;

const isEven = (num) => num % 2 == 0;