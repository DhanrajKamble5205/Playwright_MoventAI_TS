function getAverage(times) {
  let num = 0;
  let avgNum = 0;
  let count = times.length;
  // console.log(count)
  if(count === 0){
    return 0
  }
  for (let i = 0; i < times.length; i++) {
    num = num + times[i];
  }
  avgNum = num / count;
 return avgNum.toFixed(2);  // try with Math.round
}
console.log(getAverage([200, 300, 400]));
console.log(getAverage([100, 150]));
console.log(getAverage([10, 20, 25]));
console.log(getAverage([]));  // output getting: NaN
