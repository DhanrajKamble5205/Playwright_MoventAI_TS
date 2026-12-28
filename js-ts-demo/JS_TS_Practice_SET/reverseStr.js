/**
 * Revers String
 * @param {rev} text 
 * @returns 
 */

function reverseString(text) {
  let rev = "";
  for (let i = text.length - 1; i >= 0; i--) {
    // length start from 1 and array start from 0
    rev = rev + text[i];
  }
  return rev;   // what ever we received in rev that return to store at veriable.
}
console.log(reverseString("Playwright"));
console.log(reverseString("QA"));
console.log(reverseString(""));
