/**
 * Remove Duplicate Test ID
 *  Write a function removeDuplicates(ids)
 that returns a new array with each ID only once, in the order it first appeared. 
 */
function removeDuplicates(ids){
    let result = [];

    for(let i=0; i<ids.length;i++){
        if(!result.includes(ids[i])){
            result.push(ids[i]);
        }
    }
    console.log(result);
}
removeDuplicates(["TC01", "TC02", "TC01", "TC03","TC02"])
removeDuplicates(["TC05"])
removeDuplicates([])