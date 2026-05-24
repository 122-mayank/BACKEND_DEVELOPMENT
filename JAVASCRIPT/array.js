let nums =[10  , 20 , 30 , 40 , 50];

function sum(){

    let add = 0;
    
    for(let i of nums){
         add = add + i;
    }
    
    return add;

}

function average(){

    let add = 0;

    for(let i of nums){
        add = add + i;
    }

    let len = nums.length;
    return add / len;
}

function greater_num(){
  return nums.filter(num => num > 20);
}

function square_num(){

    const arr = nums.map(num => num * 2);
    return arr;

}





// find the sum 
console.log(sum());
// find the average
console.log(average());
// find the numbers greater than 20
console.log(greater_num());
// find the square of the number
console.log(square_num());