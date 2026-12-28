/**
 * Find the Missing Test Number
 * Write a 'function findMissing(numbers, n)'  that returns the missing number. 
 * @param {[1, 2, 4, 5, 6]} numbers
 * @param { 6} n
 */
function findMissing(numbers, n) {
  let missingNum = 0;

  for (let i = 1; i <= n; i++) {
    // number count start from '1 to n'
    // console.log(i)
    if (!numbers.includes(i)) {
      missingNum = i;
    }
  }
  console.log(missingNum);
}
findMissing([1, 2, 4, 5, 6], 6);
findMissing([3, 1, 2], 4);
findMissing([2], 2);
