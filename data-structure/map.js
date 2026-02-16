var object = new Map();

const arr = [1,2,3,4,6,7,8];

object.set("name" , "mann");
// object.get(name);
object.set("name" , "manan");
object.set("id" , 101);
object.set("id" , 102);
object.set("age" , 18);
console.log(object.get("name"));
console.log(object.get("id"));
object.delete("age");
object.set({"name" : "daksh"} , [1,2,3]);
object.set({"name" : "manan"} , arr);
console.log(object.size);
console.log(object);
