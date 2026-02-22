//cat api
// let btn = document.querySelector("button");

// btn.addEventListener("click" , async () => {
//    let fact =  await getFacts();
//    console.log(fact);
//    let p = document.querySelector("#result");
//    p.innerText = fact;
    
// })


// let url = "https://catfact.ninja/fact";

//axios
// async function getFacts() {
//     try {
//         let res = await axios.get(url);
//         return res.data.fact;
//     } catch(e) {
//         console.log("error - " ,e);
//         return "NO fact found";
//     }
// }

//dog image api
// let url2 = "https://dog.ceo/api/breeds/image/random";

// btn.addEventListener("click" , async () => {
//     let link = await getImage();
//     let img = document.querySelector("#result1");
//     img.setAttribute("src", link);
//     console.log(link);
    
// });

//axios
// async function getImage() {
//     try {
//         let res = await axios.get(url2);
//         return(res.data.message);
//     } catch(e) {
//         console.log("error - " ,e);
//         return "NO image found";
//     }
// }


//sending headers with api
// const url3 = "https://icanhazdadjoke.com/";

// async function getJokes(params) {
//     try {
//         const config = {headers : {Accept: "application/json"} };
//         let res = await axios.get(url3 ,config);
//         console.log(res.data);
//     } catch(err) {
//         console.log(err);
//     }
// }

//activity using Query string
//for universities
let url4 = "http://universities.hipolabs.com/search?name=";
let btn1 = document.querySelector("button");

btn1.addEventListener("click" , async () => {
    let country = document.querySelector("input").value;
    console.log(country);

    let colleges = await getCollege(country);
    show(colleges);
});

function show(colleges) {
    let list = document.querySelector("#list");
    list.innerText = "";
    for( col of colleges) {
        console.log(col.name);

        let li = document.createElement("li");
        li.innerText = col.name;
        list.appendChild(li);
    }
}


async function getCollege(country) {
    try {
        let res = await axios.get(url4 + country);
        return res.data;
    } catch(e) {
        console.log("error : " ,e);
        return [];
    }
}

//api for states





































































// fetch(url) 
// .then((res) => {
//     console.log(res);
//     return res.json();
// })
// .then((data) => {
//     console.log("data1 = " ,data.fact);
//     return fetch(url);
// })
// .then((res) => {
//     return res.json();
// })
// .then((data2) => {
//     console.log("data2 = " ,data2.fact);
// })
// .catch((err) => {
//     console.log("ERROR - " ,err);
// });

// async function getFacts() {
//    try {
//     let res = await fetch(url);
//     let data = await res.json();
//     console.log(data.fact);
//    } catch(e) {
//     console.log("error - " ,e);
//    }
// }
