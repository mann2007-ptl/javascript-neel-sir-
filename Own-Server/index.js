const express = require("express");
const app = express();
app.use(express.json());


// GET , POST , PUT  , PATCH , DELETE , HEAD , OPTIONS
// npm i cors

const users = [
    { id: 167, name: "Arjun", role: "student" },
    { id: 184, name: "Priyesha", role: "mentor" },
    { id: 234, name: "Dev", role: "student" },
    { id: 567, name: "Manan", role: "student" },
    { id: 184, name: "Jonty", role: "student" }
];

console.log("test");
console.log("test 2");

let obj = {
    name: "mann",
    age: 19,
    city: "kalol"
}

let obj1 = {
    email: "mann.patel.cg@gmail.com",
    dob: "20-06-2007"
}

app.get("/", (req, res) => {
    res.send("home page");
    res.status(200);
});

app.get("/users", (req, res) => {
    // res.send("User Data");
    // res.status(500);
    // res.status(200).json({obj , obj1})
    res.status(200).json(users);
})

// app.get("/users/1" , (req , res) => {
//     res.status(200).json(users[0]);
// })

app.get("/users/:unique_value", (req, res) => {
    // var id = req.params.unique_value;
    // console.log(req.path);
    // console.log(req.params.unique_value);
    // res.status(200).json(users[req.params.unique_value]);

    const userId = Number(req.params.unique_value);
    const user = users.find(u => u.id === userId);
    console.log("users :",user);

    for(let i=0;i<users.length;i++){
        for(let j=i+1;j<users.length;j++){
            if(users[i] === users[j]){
                return res.status(502).json({message:"duplicate ID'S found"})
            }
        }
    }

    if (!user) {
        return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json(user);

})

// ----------------------------- post method -------------------------

app.post("/users", (req, res) => {
  const newUser = {
    id: users.length + 1,
    name: req.body.name,
    role: req.body.role
  };

  users.push(newUser);

  res.status(201).json({
    message: "User created",
    user: newUser
  });
});

// ----------------------------- put method -------------------------

app.put("/users/:id", (req, res) => {

    console.log("body:-" , req.body);
    console.log("params:-" , req.params);
  const userId = Number(req.params.id);
  const index = users.findIndex(u => u.id === userId);

  if (index === -1) {
    return res.status(404).json({ message: "User not found" });
  }

  users[index] = {
    id: userId,
    name: req.body.name,
    role: req.body.role
  };

  res.status(200).json({
    message: "User replaced",
    user: users[index]
  });
});

// app.get("/profile", (req, res) => {
//     // res.send("Profile of Users")
//     // res.status(500);
//     res.status(200).json({ "key": "value", "key1": "value2", "key3": "value3" })
// })

// app.get("/data", (req, res) => {
//     // res.send(obj);
//     // res.status(200);
//     res.status(201).send(obj);
// })

// app.get("/even-odd", (req, res) => {
//     // res.send("even-odd");
//     // res.status(500)
//     res.status(402).send("even-odd");
// })



// it is the name that is given to localHost
app.listen(3000, () => {
    console.log("Server started on port 3000");
});