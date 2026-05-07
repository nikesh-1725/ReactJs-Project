

function getData(dataId){
    setTimeout(getTimmerData, 2000)
    console.log("dataId: "+dataId);
}

function getTimmerData(){
    console.log("Hey Welcome to Timer!!!!!!!!")
}

// ------   Difference -----------------------
function getTestData(dataCheck){
    setTimeout(()=>{
        console.log("Hi I am Nikesh from getTestData !!!!!")

    }, 2000)
}


// -------- Testing-----------


function getPostData(dataVal, getNextData){
    setTimeout(()=>{
        console.log("Hello I am after testing!!!!!!! "+dataVal)
        if(getNextData)
        getNextData();
    }, 2000)
}


// Callback hell example

// getPostData(1,()=> {
//     getPostData(2,()=> { getPostData(3, ()=>{getPostData(4)})})
// });

let promises= new Promise((resolve, reject)=>{

    setTimeout(() => {
        reject("failed");
    }, 1000);
})

promises.catch((error)=>{
// console.log("I am failed: "+error);
});


function getPromiseEx(val, getNextData){
    return new Promise((resolve, reject)=>{

        setTimeout(() => {
            console.log("Entered into Promises");
            resolve("Success");
            if(getNextData)
            getNextData();
        }, 2000);
    })
}

// let endData=getPromiseEx(1, ()=>{
//     console.log("I am inside the function call");
// })

// console.log(endData);

// then(resolve) and catch(reject) in Promise

const getPromise=()=>{

    return new Promise((resolve, reject)=>{
        console.log("I am a Promise")
        // resolve("success");
        reject("I am Failed in life ..)")
    })
}

// let promisesState=getPromise();

// then - resolve

// promisesState.then((msg)=>{
//     console.log("Finally I have successed: "+msg);
// });

//catch - reject

// promisesState.catch((msg)=>{
//     console.log("Hey, How are you: "+msg);

// });



// Example for Promises

const asyncFunc1=()=>{
return new Promise((resolve, reject)=>{
    setTimeout(() => {
        console.log("data1");
        resolve("In Async Function 1");
    }, 3000);
})
}

// console.log("Function 1");
// let p1=asyncFunc1();
// p1.then((msg)=>{
// console.log("Function 2");
// let p2=asyncFunc2();
// p2.then((msg)=>{
// });
     
// });

// Simplifing the above 

// console.log("Function 1");
// asyncFunc1().then((msg)=>{
// console.log("Function 2");
// asyncFunc2().then((msg)=>{
// });
     
// });


const asyncFunc2=()=>{
return new Promise((resolve, reject)=>{
    setTimeout(() => {
        console.log("data2");
        resolve("In Async Function 2");
    }, 3000);
})
}

// console.log("Function 2");
// let p2=asyncFunc2();
// p2.then((msg)=>{
//     console.log(msg);
// });


// Callback hell
function getPostDatas(dataVal, getNextData){
    setTimeout(()=>{
        console.log("Hello I am after testing!!!!!!! "+dataVal)
        if(getNextData)
        getNextData();
    }, 2000)
}

// Callback hell

getPostDatas(1,()=> {
    getPostDatas(2,()=> { 
        getPostDatas(3, ()=>{
            getPostDatas(4)})})
});

// Promise Chain

function getPromiseChain(dataNeeded){
    return new Promise((resolve, reject)=>{
        setTimeout(()=>{
            console.log("data",dataNeeded)
            resolve("success");
    }, 5000)
})
}

// Promise Chain 

getPromiseChain(1).then((msg)=>{
   return getPromiseChain(2)
}).then((res)=>{
    return getPromiseChain(3)
}).then((res)=>{
     console.log(res);
});


// async - await


function getAsyncData(dataCollection){
    return new Promise((resolve, reject)=>{
        setTimeout(() => {
         console.log("Async data: "+dataCollection); 
         resolve("success");
        }, 2000);

    })
}

async function getAllData() {
    console.log("Fetching data 1");
    await getAsyncData(1);
    console.log("Fetching data 2");
    await getAsyncData(2);
    console.log("Fetching data 3");
    await getAsyncData(3);
    console.log("Fetching data 4");
    await getAsyncData(4);
    
}


// IIFE: Immediately Invoked Function Expression

// IIFE is a function that is called immediately as soon as it is defined.

( function (){
    console.log("Hey I am from the IIFE !!!!!!!!!!")
    
})();


// Practice


function getAsyncPracticeData(dataCollection){
    return new Promise((resolve, reject)=>{
        setTimeout(() => {
         console.log("Async data: "+dataCollection); 
         checkDataToConfirm(resolve, dataCollection);
        }, 2000);

    })
}

async function getPracticeData() {
    console.log("Fetching data 1");
    await getAsyncPracticeData(1);
    console.log("Fetching data 2");
    await getAsyncPracticeData(2);
    console.log("Fetching data 3");
    await getAsyncPracticeData(3);
    console.log("Fetching data 4");
    await getAsyncPracticeData(4);
    
}

function checkDataToConfirm(resolve, dataCollection){
    if(dataCollection==1){
       return resolve("success");
    }
}












