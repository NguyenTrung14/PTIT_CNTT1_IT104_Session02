function checkElement(arr,num){
    for(let number of arr){
        if(number === num){
            return true;
        }
    }
    return false;
}