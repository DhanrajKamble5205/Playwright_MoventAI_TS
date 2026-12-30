function isSortedAscending(values) {
  let num1 = 0;
  for (let i=0; i< values -1 ;i++) {
    values[i]= num1;
    console.log(values[i] < num1);
    }
}
isSortedAscending([10, 20, 20, 35]);
// isSortedAscending([10, 30, 25]);
// isSortedAscending([]);
