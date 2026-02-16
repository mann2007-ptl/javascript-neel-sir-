class A {
    constructor (v2 , v1){
        this.v1 = v1;
        this.v2 = v2;
    }

    method_1(){
        console.log("this is the method present in class 'A'")
    }

}

class B extends A {         // extends :- One class is taking properties and methods from another class.Child class copies features of Parent class.
    constructor(v1,v2,v3){
        super(v1,v2);          // super can access the variable that has been in the parent class
        this.v3 = v3;     
    }

    method_2(){
        console.log("this is the method present in class 'B'")
    }
}

let obj1 = new B ("v1" , "v2" , "v3");
console.log(obj1.v3);
console.log(obj1.v1);
console.log(obj1.v2);


// let obj2 = new A ("100" , "200");
// console.log(obj2.v1);
// console.log(obj2.v2);
// console.log(obj2.v3);


// obj1.method_1();

// obj2.method_1();   // this will also print the method that has been in parent class    


// obj1.method_2();   // this will not work because we are calling method form child to parent class which is not possible , we can access method from parent to class only

obj1.method_2();