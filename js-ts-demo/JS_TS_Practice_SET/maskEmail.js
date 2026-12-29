/**
 * Mask an Email for Logs
 * split - to divide name and domain name.
 * slice - to remove the first char from the string.
 */
function maskEmail(email) {
  let markEmailId = email.split("@");
  firstLetter = markEmailId[0][0]; // first string, first char
  lastLetter = markEmailId[0].slice(1);
  const maskedEmail = firstLetter + lastLetter.replaceAll(/./g, "*") + "@" + markEmailId[1];
  console.log(maskedEmail);
}
maskEmail("uday@example.com");
maskEmail("qa.lead@movent.ai");
maskEmail("a@test.com");
