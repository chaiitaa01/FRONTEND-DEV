//  event bubbling

// let div = document.querySelector("div");
// let ul = document.querySelector("ul");
// let lis = document.querySelectorAll("li");

// div.addEventListener("click" ,function() {
//     console.log("div was clicked");
// });

// ul.addEventListener("click" ,function(event) {
//     event.stopPropagation();
//     console.log("ul was clicked");
// });

// for(li of lis) {
//     li.addEventListener("click" ,function(event) {
//         event.stopPropagation();
//         console.log("li was clicked");
//     });
// }

let btn = document.querySelector("button");
let ul = document.querySelector("ul");
let inpt = document.querySelector("input");



btn.addEventListener("click" ,function()  {
    let item = document.createElement("li");
    item.innerText = inpt.value;

    let dltBtn = document.createElement("button");
    dltBtn.innerText = "delete";
    dltBtn.classList.add("delete");
    item.appendChild(dltBtn);
    ul.appendChild(item);
    inpt.value = "";
});

ul.addEventListener("click" , function(event) {
    if(event.target.nodeName == "BUTTON") {
        let listItem = event.target.parentElement;
        listItem.remove();
        console.log("delete");
    } 
});
