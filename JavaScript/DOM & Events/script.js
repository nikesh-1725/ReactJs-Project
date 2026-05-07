let body = document.querySelector("body");

body.style.backgroundColor = "lightblue";

// div addition

let div = document.createElement("div");
div.textContent = " Hello World";
div.style.backgroundColor = "yellow";
div.style.padding = "10px";



body.appendChild(div);


//button addition

let button = document.createElement("button");
button.textContent = "Google Search";
button.style.backgroundColor = "blue";
button.style.padding = "8px 12px";
button.style.color = "white";
button.style.cursor = "pointer"

button.onclick = function () {
    // window.location.href="https://www.google.com";
    console.log("Entered into Search Engine");
    alert("Are you sure");
    // New browser Example

    window.open("https://www.google.com", "_blank");

};


body.appendChild(button);

// p paragraph addition

let p = document.createElement("p");
p.textContent = "I am from the Paragraph";

body.appendChild(p);

// h1 addition

let h1 = document.createElement("h1");
h1.textContent = "I am from h1 Context";

body.appendChild(h1);

function test() {
    console.log(arguments[2]);
}

test(1, 2, 3);

test(2, 6, 8);


const obj = {
    value: "nikesh",
    getData: function () {
        console.log("Hi I am " + this.value);
    }
};

obj.getData();


class Person {
    constructor(name) {
        this.name = name;
    }

    greet() {
        console.log("Hello " + this.name);
    }
}

let res = new Person("Nikesh");

res.greet();

let click = document.querySelector("button");

click.ondblclick = () => {
    console.log("Clicked 2x times");
}

body.appendChild(click);

let pointerCheck=document.querySelector(".pointerCheck");

pointerCheck.onmouseover=()=>{
    console.log("Hey you are crazy");
}

// *********   getElementById  ****************

let access=document.getElementById("access");

access.textContent = " Good Morning! " + access.textContent;


let paragraphValue=document.getElementById("propertiesEx");
console.log(paragraphValue.tagName);
console.log(paragraphValue.innerText)
console.log(paragraphValue.textContent)

console.log(paragraphValue.innerHTML);

console.log(paragraphValue.children)
console.log(paragraphValue.childNodes)

console.log(paragraphValue.firstElementChild)
console.log(paragraphValue.lastElementChild)

console.log(paragraphValue.parentElement)


let question1=document.querySelector(".question1");

question1.textContent += "from Apna College";

// let box=document.querySelector(".box");


// let innerLine=box.firstElementChild.firstElementChild;

// innerLine.textContent += " with more power";

// console.log(innerLine.textContent);

// let secondLine=box.lastElementChild.lastElementChild;

// secondLine.textContent += "with more power";

// console.log(secondLine.textContent);

// let question2=document.querySelectorAll(".box p");
// console.log(question2);
// question2.forEach((p, index)=>{

//     p.innerText+=" with more power "+(index+1);
// });


let paragraphs = document.querySelectorAll(".box p");

paragraphs.forEach((p, index) => {
    p.innerText += " ➤ Appended " + (index + 1);
});

let divs=document.querySelectorAll(".box");

for(let div of divs){
    console.log(div.textContent);
}

let attributeEx= document.querySelectorAll("p");

for(let p of attributeEx){
    p.style.backgroundColor="green";
console.log(p.getAttribute("id"));
}



// Events 

let eventBtn= document.createElement("button");

eventBtn.onclick=(e)=>{
    console.log(e);
}
eventBtn.textContent = "Event Button";
eventBtn.style.color = "red";
eventBtn.style.padding = "10px 20px";  // makes it bigger           // optional, makes it wide enough
eventBtn.style.backgroundColor = "white";


body.appendChild(eventBtn);


let practiseButton= document.createElement("button");