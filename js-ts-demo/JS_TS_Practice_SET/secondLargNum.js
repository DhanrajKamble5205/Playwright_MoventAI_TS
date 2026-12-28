function secondLargest(numbers) {
  let largNum = null;
  let secondLarg = null;
  let nums = [...new Set(numbers)]; // remove duplicate

  for (const num of nums) {
    if (num > largNum) {
      largNum = num;
    } else if (num > secondLarg && largNum > secondLarg) {
      secondLarg = num;
    }
  }
  console.log(secondLarg);
}
secondLargest([10, 40, 30, 20]);
secondLargest([5, 5, 3]);
secondLargest([7, 7]);
