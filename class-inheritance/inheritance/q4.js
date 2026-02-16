class teacher {
    constructor(name){
        this.name = name;
    }
}

class subject {
    constructor(title){
        this.title = title;
    }
}

class classroom {
    constructor(roomNo){
        this.roomNo = roomNo;
    }
}

var teacher1 = new teacher ("Neel Sir");
console.log(teacher1);

var subject1 = new subject ("Javascript");
console.log(subject1);

var classroom1 = new classroom ("CG Lab 714");
console.log(classroom1);