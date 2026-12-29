/**
 * Format Test Duration
 * parseInt - used to get number from float.
 * @param {*} totalSeconds
 */

function formatDuration(totalSeconds) {
  const hourNum = totalSeconds / 60; // divided num and get float number
  const intHour = parseInt(hourNum, 10); // convert float num to integer
  const minutes = totalSeconds % 60; // get remainder

  console.log(`Formated Time: ${intHour}:${minutes}`); // join hours and minutes
}
formatDuration(75);
formatDuration(5);
formatDuration(600);
formatDuration(3599);
formatDuration(5999);
