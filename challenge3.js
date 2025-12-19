// Even or Odd Checker code

let evenNum = 0;
let oddNum = 0;

// for Loop 
for (let num = 1; num <= 20; num++) {
  if (num % 2 === 0) {
    console.log(`${num} is even`);
    evenNum++;
  } else {
    console.log(`${num} is odd`);
    oddNum++;
  }
}

// to display both odd and even numbers

console.log(`Even numbers: ${evenNum}`);
console.log(`Odd numbers: ${oddNum}`);
