const baseURL = "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies";

const dropdowns = document.querySelectorAll(".dropdown select");
const btn=document.querySelector("form button");
const fromCurr=document.querySelector(".from select");
const toCurr=document.querySelector(".to select");
let msg=document.querySelector(".msg");

for (let select of dropdowns) {
    for (currCode in countryList) {
        // console.log(currCode, countryList[currCode]);
        let newOption = document.createElement("option");
        newOption.innerText = currCode;
        newOption.value = currCode;
        if(select.name==="from" && currCode==="USD"){
            newOption.selected="selected";
        }
        else if(select.name==="to" && currCode==="INR"){
            newOption.selected="selected";
        }
        select.append(newOption);
    }
    console.log("select: "+select); 
    select.addEventListener("change", (evt)=>{
        updateFlag(evt.target);
        // Another Way to do
    //      select.addEventListener("change", (evt)=>{
    // let currCode=evt.target.value;
    // if(select.name==="from")
    // document.querySelector("#fromImg").src=`https://flagsapi.com/${countryList[currCode]}/flat/64.png`;
    // if(select.name==="to")
    // document.querySelector("#toImg").src=`https://flagsapi.com/${countryList[currCode]}/flat/64.png`;
    // console.log(currCode, countryList[currCode]);
    });

}

const updateFlag=(element)=>{
    let currCode=element.value;
    let countryCode=countryList[currCode];
    let newSrc=`https://flagsapi.com/${countryList[currCode]}/flat/64.png`;
    let img=element.parentElement.querySelector("img");
    img.src=newSrc;
};


btn.addEventListener("click", async (evt)=>{
    evt.preventDefault();
    let amount = document.querySelector(".amount input");
    let amtVal=amount.value;
    if(amtVal==="" || amtVal<1){
        amtVal=1;
        amount.value="1";
    }
    const URL=`${baseURL}/${fromCurr.value.toLowerCase()}.json`;
    let response=await fetch(URL);
    let data= await response.json();
    let rate = data[fromCurr.value.toLowerCase()][toCurr.value.toLowerCase()];
    let convertedAmount = rate * amtVal;
    msg.innerText = amtVal+" "+fromCurr.value +" = "+ convertedAmount.toFixed(2)+" "+toCurr.value;
});