var name1 = new Set();

name1.add(1);
console.log(name1);
name1.add(2);
console.log(name1);
name1.add(3);
console.log(name1);

name1.add(2);
console.log(name1);

console.log(name1.size);
console.log(name1.has(2));
console.log(name1.has(5));

name1.delete(1);
console.log(name1);