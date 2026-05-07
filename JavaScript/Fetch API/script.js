// Testing Purpose
let h1=document.querySelector("h1");
h1.append("  I am finally added");

// Fetch API started

const URL="https://jsonplaceholder.typicode.com/posts";
let button=document.querySelector("#btn");
let para=document.querySelector("#facts");

// ----------------Example 1---------------------

// const getFacts= async ()=>{

//     console.log("Entered into Async function......");
//     let response= await fetch(URL);
//     console.log(response.status);
//     let jsonResponse= await response.json();
//     console.log(jsonResponse[1].body);
//     processData(jsonResponse);
//     // para.innerText=jsonResponse[2].body;

// }

// button.textContent="Get Accurate Data";

// button.addEventListener("click", getFacts);

// function processData(data){
//             let val="";
//     for(let i=0;i<data.length;i++){
//         console.log("Hi I am for loop: "+data[i].body);
//         val=val+data[i].body+"\n\n";

        
//     }
//     para.innerText=val;
// }


// ----------------Example 2---------------------


// let posts = [];        // stores API data
// let currentIndex = 0; // tracks current position

// button.addEventListener("click", handleClick);

// async function handleClick() {
//     // Fetch only once
//     if (posts.length === 0) {
//         await fetchPosts();
//     }
//     // Display current item
//     para.innerText = posts[currentIndex].body;

//     // Move to next index
//     currentIndex++;

//     // Reset when end is reached
//     if (currentIndex >= posts.length) {
//         currentIndex = 0;
//     }
// }

// async function fetchPosts() {
//     try {
//         const response = await fetch(URL);
//         const data = await response.json();
//         posts = data;
//     } catch (error) {
//         console.error("Error fetching posts:", error);
//     }
// }


// Using then from Promises

function getDataUsingPromisesThen(){
    fetch(URL).then((res)=>{
        return res.json();
    }).then((data)=>{
        console.log("Data: "+data);
        return para.innerText=data[2].body;
    })
}

button.addEventListener("click", getDataUsingPromisesThen)

// Using Async & Await -- Better and Undrestandable

//  const getFacts= async ()=>{

//     console.log("Entered into Async function......");
//     let response= await fetch(URL);
//     console.log(response.status);
//     let jsonResponse= await response.json();
//     console.log(jsonResponse[1].body);
//     para.innerText=jsonResponse[2].body;
// }


// Home Work Problem - Call POST API

fetch("https://jsonplaceholder.typicode.com/posts", {
  method: "POST",
  headers: {
    "Content-Type": "application/json"
  },
  body: JSON.stringify({
    title: "Test Title",
    body: "This is a test post",
    userId: 1
  })
})
.then(response => response.json())
.then(data => console.log(data))
.catch(error => console.error(error));

// Below code throws CORS Error

// fetch("https://reqres.in/api/users", {
//   method: "POST",
//   headers: {
//     "Content-Type": "application/json"
//   },
//   body: JSON.stringify({
//     name: "Nikesh",
//     job: "Developer"
//   })
// })
// .then(res => res.json())
// .then(data => console.log(data))
// .catch(error => console.error(error));
