/**
 * 8. FizzBuzz NUM series
 * multiples of 3 use
"Fizz" 
, for multiples of 5 use 
"Buzz" 
, for multiples of both 3 and 5 use 
"FizzBuzz" 
 */

function fizzBuzz(n) {
  for (let i = 1; i <= n; i++) {
    if (i % 3 === 0 && i % 5 === 0) {
      console.log("FizzBuzz");
    } else if (i % 3 === 0) {
      console.log("Fizz");
    } else if (i % 5 === 0) {
      console.log("Buzz");
    } else {
      console.log(i);
    }
  }
}
fizzBuzz(5)
fizzBuzz(15)
