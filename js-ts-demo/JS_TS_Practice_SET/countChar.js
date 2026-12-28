function countChar(text, ch){
    let count =0;
    for(const char of text){
        if(char.includes(ch)){
            count++;
        }
    }
    console.log(count);
}
countChar("banana", "a");
countChar("Testing", "t");
countChar("QA", "z");