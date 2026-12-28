/**
 * Count Words in a Test Step
 *
 */

function countWords(step) {
  const words = step.trim().split(" ");
// console.log(words)
  if (words.includes('')) {
    console.log(0);
    return;
  }
  console.log(words.length);
}
countWords("Click the login button");
countWords(" Enter valid email ");
countWords(" ");
