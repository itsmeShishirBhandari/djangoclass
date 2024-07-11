// //async and await
// async function fetchData(){
//     try{
//         let data = await fetch("https://jsonplaceholder.typicode.com/todos");
//         let maindate = await data.json(); 
//         maindate.forEach(element => {
//             console.log(element.id);
//             console.log(element.title);
            
//         });
//     }catch(e){
//         console.log("error Message " + e.message);
//     }
// }
// fetchData();

// let a = document.getElementById("one");
// a.textContent = "Hello Word";

// let b = document.getElementsByClassName("two");
// b[0].textContent = "Hello BY Class";

// let c = document.getElementsByTagName("p");
// c[0].textContent = "by tag name";

// let d = document.querySelector(".three");
// d.textContent="for Query Selector";

// a.style.color = "green";

let a = document.getElementById("add");
let b = document.getElementById("sub");
let c = document.getElementById("number");
let d = document.getElementById("reset");

let count = 0;

a.addEventListener("click",()=>{
        if(count< 10){
            count++; 
            c.textContent = count;
        }else{
            alert("cannot go more than 10");
        }
})


b.addEventListener("click",()=>{
    if(count > 0) {
        count--; 
        c.textContent = count;
    }else{
        alert("cannot go less than 0");
    }
})


d.addEventListener("click",()=>{
    c.textContent = 0;
})







