// Q1
let btn = document.createElement("button");
let inpt = document.createElement("input");
btn.innerText = "Click me!";

document.querySelector("body").append(inpt);
document.querySelector("body").append(btn);

// Q2
btn.setAttribute("id" ,"username");
inpt.setAttribute("placeholder" ,"username");

// Q3
let btn1 = document.querySelector("#btn");
btn.classList.add("btn1Style");

// Q4
let h1 = document.createElement("h1");
h1.innerHTML = "<u>DOM Practice<u/>";
document.querySelector("body").append(h1);

// Q5
let p = document.createElement("p");
p.innerHTML ="<p>Apna College <b>Delta</b> Practice</p>" ;
document.querySelector("body").append(p);