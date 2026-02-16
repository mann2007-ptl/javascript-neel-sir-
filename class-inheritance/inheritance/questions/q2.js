class user{
    constructor (username){
        this.username = username;
    }

    showUserName(){
        console.log(this.username);
    }
}

class employee extends user{
    constructor(username , employeeId){
        super(username);
        this.employeeId = employeeId;
    }

    showEmployeeId(){
        console.log(this.employeeId);
    }
}

class manager extends employee{
    constructor (username , employeeId , department){
        super(username , employeeId);
        this.department = department;
    }

    showManagerDetails(){
        console.log(`the username is :- ${this.username}`) ;
        console.log(`the employeeID is :- ${this.employeeId}`);
        console.log(`the department is :- ${this.department}`);
    }
}

let obj1 = new manager ("mann patel" , 101 , "Engineering");
obj1.showManagerDetails();