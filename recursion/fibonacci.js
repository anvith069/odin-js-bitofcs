


const fibs = function(number){
    let first = 0,second = 1;
    const array = [first,second];
    for(let i=1; i<=number-2;i++){
        sum = first + second;
        first = second;
        second = sum;
        array.push(sum);
    }
    return array;
}

const fibsRec = function(number){
    if(number==2) return [0,1];
    if(number==1) return [0];
    const arr = fibsRec(number-1);
    return [...arr,arr.at(-1)+arr.at(-2)];
}

console.log(fibsRec(8));