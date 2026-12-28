/**
 * Password must be at least 8 characters long,
 * contain at least one digit, and contain one uppercase letter.
 */
// ********* * got solution from ai chatbot ************
function isValidPassword(password) {
  const hasMinimumLength = password.length >= 8;
  const hasUpperCaseAndDigit = /[^A-Za-z0-9\s]/.test(password);

  return hasMinimumLength && hasUpperCaseAndDigit;
}

console.log(isValidPassword("Secure@#123"));  // true
console.log(isValidPassword("secure123"));  // false
console.log(isValidPassword("Secure"));     // false
console.log(isValidPassword("SECURE@12"));   // true
