class A {
    constructor (v2 , v1){
        this.v1 = v1;
        this.v2 = v2;
    }

    method_1(){
        console.log("this is the method present in class 'A'")
    }

    static method_3(){
        console.log("this is the method present in class 'A' of method 3")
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


let obj1 = new A (10 , 20);

// obj1.method_1();
// obj1.method_3();

// console.log(obj1.v1 , obj1.v2);

// ---------> while we write static in a methods , it wll remain static and it can't access through (obj1.method_3();)
//   we have to use the class name like (A.method_3();)  to access the static method.....
 


obj1.method_1();
// obj1.method_3();

A.method_3();

B.method_3();   // we can use class B to access static method 
