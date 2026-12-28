/**
 * 7. count the vowels
 * @param {*} text 
 */
function countVowels(text) {
  let vowel = "a,e,i,o,u";
    let count = 0;

  text = text.toLowerCase().trim();

  for (let i = 0; i < text.length; i++) {
    if (vowel.includes(text[i])) {
      count++;
    }
  }
  console.log(count);
}
countVowels("Automation Testing");
countVowels("QA");
countVowels("xyz");
