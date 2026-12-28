function sumEvens(numbers) {
  let sumOf = 0;
  for (const num of numbers) {
    if (num % 2 === 0) {
        sumOf = sumOf + num;
    } 
  }
  console.log(sumOf);
}
sumEvens([1, 2, 3, 4, 5, 6]);
sumEvens([1, 3, 5])
sumEvens([-2, 4])
