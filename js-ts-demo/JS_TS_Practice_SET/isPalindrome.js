/**
 * isPalindrome
 */

function isPalindrome(text) {
  text = text.toLowerCase();  // convert input in lower case
  let rev = "";   // store the reverse char
  for (let i = text.length - 1; i >= 0; i--) {
    rev = rev + text[i];  // get the last alph of string
  }

  if (rev == text) {
    console.log(`This text is palindrome: ${text}`);
  } else {
    console.log(`This text is not palindrome: ${text}`);
  }
  // console(rev)
}

isPalindrome("Level");
isPalindrome("madam");
isPalindrome("Testing");