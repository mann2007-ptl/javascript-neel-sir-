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


class C extends B{
    constructor(v1,v2,v3,v4,v5){
        super(v1,v2,v3);
        this.v4 = v4;
        this.v5 = v5;
    }
}

var obj1 = new C (10,20,30,40,50);
console.log(obj1);

obj1.method_1();
obj1.method_2();
// obj1.method_3();   // method_3 is written in static so we cant access it


A.method_3();   // we can access static method using class name