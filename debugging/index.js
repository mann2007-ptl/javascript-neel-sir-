setTimeout(() => {
  console.log("Timeout completed");
}, 100);

for (let i = 1; i <= 3; i++) {
  console.log("Loop count:", i);
}

setTimeout(() => {
  console.log("First timeout");
}, 100);

let count = 1;

const intervalId = setInterval(() => {
  console.log("Count:", count);
  count++;

  if (count > 5) {
    clearInterval(intervalId);
    console.log("Interval stopped");
  }
}, 1000);

console.log("Synchronous code");