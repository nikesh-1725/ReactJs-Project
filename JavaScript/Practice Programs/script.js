let body=document.querySelector("body");

let btn=document.createElement("button");

btn.textContent="Click";

let color="red";

btn.onclick=()=>{
    if(color=="red")
    {
        body.style.backgroundColor="red";
        color="green";
    }
    else{
        body.style.backgroundColor="green";
        color="red";
    }
}

body.appendChild(btn);

