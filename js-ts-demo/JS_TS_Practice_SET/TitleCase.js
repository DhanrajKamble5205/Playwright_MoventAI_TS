/**
 * Title Case Test Names
 * first letter of every word upper case and the rest lower case.
 */

function toTitleCase(name) {
  let word = name.split(" ");
  let result = [];

  if (name === "") {
    console.log('""');
  } else {
    for (let w of word) {
      let TitleCase = w[0].toUpperCase();
      let TitleLower = w.slice(1).toLowerCase();

      result.push(TitleCase + TitleLower);
    }
  }
  console.log(result.join(" ")); // added all the element of array by seperated of " " space.
}
toTitleCase("verify login with valid user");
toTitleCase("cHECK cART");
toTitleCase("");
