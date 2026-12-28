function getAverage(times) {
  let num = 0;
  let avgNum = 0;
  let count = times.length;

  for (let i = 0; i < times.length; i++) {
    num = num + times[i];
  }
  avgNum = num / count;
  console.log(avgNum.toFixed(2));
}
getAverage([200, 300, 400]);
getAverage([100, 150]);
getAverage([10, 20, 25]);
getAverage([]);
