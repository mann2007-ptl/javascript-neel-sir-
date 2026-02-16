class car{
    constructor(brand , price){
        this.brand = brand;
        this.price = price;
    }
}

class owner extends car{
    constructor(name , brand , price){
        super(brand , price);
        this.name = name;
    }
}

var car1 = new car ("BMW" , "3.5 Cr");
console.log(car1);

var car2 = new car("AUDI" , "2.5 Cr");
console.log(car2);

var owner1 = new owner ("mann");
console.log(owner1);

// console.log(car1.name);         we cant excess this name bcz it is present in class 2 


let obj1 = new owner ("manan" , "rolls royce" , "10 Cr");
console.log(obj1);