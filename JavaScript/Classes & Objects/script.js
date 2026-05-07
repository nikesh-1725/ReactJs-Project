let para=document.createElement("p");
let body=document.querySelector("body");


para.textContent="Hi I am from script";

body.appendChild(para);


const student={
    fullName: "Nikesh",
    marks:94.5,
    printMarks: function(){
        console.log("marks= ", this.marks);
    }
}


const employee={
    calcTax(){
        console.log("tax rate is 10%");
    }
};

const karanArjun={
    salary:50000,
};

const karanArjun1={
    salary:50000,
    calcTax(){
        console.log("tax rate is 20%");
    },
    calsi(){
        console.log("tax rate is 30%");
    },
};

const karanArjun2={
    salary:50000,
};

karanArjun.__proto__=employee;
karanArjun1.__proto__=employee;
karanArjun2.__proto__=employee;



// Class creation


class Toyota{

    constructor(brand, milege){
        console.log("Welcome to Toyota");
        this.brand=brand;
        this.milege=milege;
    }

    start(){
        console.log("Vechile has started");
    }

    stop(){
        console.log("Vechile is stopped");
    }
    brandCheck(brand){
        // this.brand=brand;
    }
}

let fortuner=new Toyota("Tayota", "12Km/L");
fortuner.brandCheck("Hey are you crazy?")
let lexus=new Toyota();


class Parent{

    constructor()
    {
        
        console.log(" Parent Constructor");
    }

    check(){
        let val=10;
        console.log("Hey I am from parent");
    }

}

class Child extends Parent{

    constructor(){
     super();
        console.log("Child Constructor");
    }

    check(){
        super.check();
        console.log("I am from Child");
    }
    
    
}

new Child();

let parent=new Child();

 let data="I am data feseher";

class User{
   

    constructor(hurt, email){
        this.hurt=hurt;
        this.email=email;
    }
    viewData(){
        console.log("Here is the email and name: ", this.hurt , this.email);
    }
}


class Admin extends User{

    editData(){
        data="I am experienced";
    }
}

let userDefined=new User("Nikesh", "nikesh@email.com");
userDefined.viewData();














