// Q1.deletealloccurrencesofelement ‘num' ,num = 2

let arr = [1,2,3,4,5,6,2,3];
let num = 2;

for(i=0; i<arr.length; i++) {
    if(arr[i] == num) {
        arr.splice(i ,1);
    }
}

console.log("Obtanied array after deletion of occurence of num 2",arr);

// Q2.find the no of digits in a number.
let number = 1245;
let count = 0;

let copy = number;

while(copy > 0) {
    count++;
    copy = Math.floor(copy/10);
}

console.log(count);

// Q3.find the sum of digits in a number 
let nmber = 123456789;
let sum = 0;

let copy1 = nmber ;

while(copy1 > 0 ) {
    digit = copy1 % 10;
    sum += digit;
    copy1 = Math.floor(copy1/10);
}

console.log(sum);

// Q4. factorial of number n 
let n = 4;
let factorial = 1;

for(let i=1; i<=n; i++) {
    factorial *= i;
}

console.log(`Factorial of ${n} is ${factorial}`);

// Q5. largest number in an array with only positive numbers
let array = [2,4,6,8,45,14,1,0];
let largest = 0;

for(let i=0; i<=array.length; i++) {
    if(largest <array[i]) {
        largest = array[i];
    }
}

console.log(largest);