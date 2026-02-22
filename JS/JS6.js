// Q1
let arr = [1,6,4,8,2,11,14,9,5];
let num = 4;

// function that finds larger than a number.
function getLargeNum(arr , num) {
    for(let i = 0; i < arr.length; i++) {
        if(arr[i] > num) {
            console.log(arr[i]);
        }
    }
}

getLargeNum(arr , num);

// Q2
let str = "abcdabcdefgggh";

// function that extract unique characters from a string.
function getString(str) {
    let ans  = "";
    for(let i = 0; i < str.length; i++ ) {
        let currChar = str[i];
        if(ans.indexOf(currChar) == -1) {
            ans += currChar;
        }
    }
    return ans;
}

getString(str);

// Q3
let country = ["Australia" , "Germany" ,"United States of America"];

// function that returns a largest country name as output.
function longestName(country) {
    let ansIndex = 0;
    for(let i = 0; i < country.length; i++) {
        let ansLen = country[ansIndex].length;
        let currLen = country[i].length;
        if(currLen > ansLen) {
            ansIndex = i;
        }
    }
    return country[ansIndex];
}

longestName(country);

// Q4
let string = "Chaitanya";

// function that counts the number of vowels in a given string.
function countVowels(string) {
    let count = 0;
    for(let i = 0; i < string.length; i++) {
        if(
            string.charAt(i) == "a" ||
            string.charAt(i) == "e" ||
            string.charAt(i) == "i" ||
            string.charAt(i) == "o" ||
            string.charAt(i) == "u"

        ) {
            count++;
        }
    }
    return count;
}

countVowels(string);

// Q5
let start = 100;
let end = 200;

// function to generate a random number within a range (start, end).
function generateRandom(start ,end) {
    let diff = end - start;
    return Math.floor(Math.random() *diff )  + start;
}

generateRandom(start, end);
