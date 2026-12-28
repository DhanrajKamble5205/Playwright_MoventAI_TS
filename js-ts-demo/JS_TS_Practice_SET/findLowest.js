const { toEditorSettings } = require("typescript");

/**
 * find the lowest time out
 * @param times
 */
function findSlowest(times) {
  let num = 0;
  let max = null;

  for (let i = 0; i < times.length; i++) {
    num = times[i]; // array of num

    if (num > max) {  // verify num > max
      max = num; // if current num is greater than max then replace max num
    }
  }
  console.log(max); // print max num
}
findSlowest([120, 340, 95, 410, 220]);
findSlowest([250]);
findSlowest([]);
