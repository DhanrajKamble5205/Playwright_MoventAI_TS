/**
 * 1. Pass Fail
 * @param {*} score 
 * @param {*} passMark 
 */
function getResult(score, passMark){
    if(score > 59 && score < 100){
        console.log("Passed")
    }
    else if( score < 60){
        console.log('Failed')
    }
    else if( score < 0 || score > 100){
        console.log('Invalid Number...')
    }
}
getResult(120,60);