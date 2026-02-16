class person{
    constructor(name){
        this.name = "mann";
    }
    showName(){
        console.log(this.name);
    }
}

class student extends person{
    constructor(name , rollno){
        super(name);
        this.rollno = rollno;
    }

    showDetails(){
        console.log(`the name of student is "${this.name}" and the roll-no. of student is "${this.rollno}"`);  
    }
}

let obj1 = new person (this.name);
obj1.showName();
let obj2 = new student ("mann" , 26);
obj2.showDetails();