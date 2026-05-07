let boxs=document.querySelectorAll(".box");
let resetBtn=document.querySelector("#reset-btn");

const winPatterns = [
  [0, 1, 2],
  [0, 3, 6],
  [0, 4, 8],
  [1, 4, 7],
  [2, 5, 8],
  [2, 4, 6],
  [3, 4, 5],
  [6, 7, 8],
];

let val="X";
boxs.forEach((b)=>
{
   b.addEventListener("click",()=>{
    resetBtn.textContent="Reset Game";
    if(val=="X")
    {
        b.textContent="O";
        val="O";        
    }
    else{
        b.textContent="X";
        val="X";
    }
    checkPatterns();
   })

})


const checkPattern = ()=>{
for(let pattern of winPatterns){

    boxs.forEach((b)=>{
        if(pattern[0]==b.textContent && pattern[1]==b.textContent && pattern[0]==b.textContent ){
            console.log("Won Pattern: "+pattern);
        }
    })
    // console.log("Patterns: "+pattern);
}
}

const checkPatterns = () => {
  for (let pattern of winPatterns) {

    let pos1 = boxs[pattern[0]].textContent;
    let pos2 = boxs[pattern[1]].textContent;
    let pos3 = boxs[pattern[2]].textContent;

    if (pos1 !== "" && pos1 === pos2 && pos2 === pos3) {
      console.log("Winner: " + pos1);
      console.log("Winning Pattern: " + pattern);
        boxs[pattern[0]].classList.add("win");
        boxs[pattern[1]].classList.add("win");
        boxs[pattern[2]].classList.add("win");
        resetBtn.textContent="New Game";
    }
  }
};


resetBtn.addEventListener("click",()=>{
    boxs.forEach((b)=>{
        b.textContent="";
    });
});






