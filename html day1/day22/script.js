// let a = document.getElementById("hello");
// let c = document.querySelector("div");

// //async and await
// async function fetchData(){
//     try{
//         let data = await fetch("https://jsonplaceholder.typicode.com/todos");
//         let maindate = await data.json(); 
//         maindate.forEach(element => {
//             let b = document.createElement("h1");
//             b.textContent = element.title;
//             c.append(b);
//             let d = document.createElement("p");
//             d.textContent = element.id;
//             c.append(d);
//         });
//     }catch(e){
//         console.log("error Message " + e.message);
//     }
// }
// fetchData();

console.log("hello");
let a = document.getElementById("menuList")
a.style.maxHeight = "0px";

function toggleMenu(){
    if(a.style.maxHeight == "0px")
    {
        a.style.maxHeight = "300px";
    }
    else{
        a.style.maxHeight = "0px";
    }
}


