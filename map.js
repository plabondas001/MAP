const number = [1,2,3,4,5];

const newArr = number.map(number=>number+1)
// console.log(newArr);


const multiply = number.map(number=> number * number);
// console.log(multiply);


const name = ['plabon', 'purno', 'atindra', 'arjun'];

const nam = name.map((person,index) => {
    
    
    
    return person;
    
})


// sum 
const p = [5,8,2,6];
let sum = 0
const i = p.map(value =>{
    sum+= value;
})

console.log(sum);
