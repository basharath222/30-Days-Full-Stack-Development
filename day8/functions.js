//function declaration
function add(a,b){
    return a+b;
}
function mul(a,b){
    console.log(a*b);
}
console.log(add(4,6));
mul(4,6)

//function expression
let sub = function(a,b){
    return a-b;
}

console.log(sub(10,3));

//arrow function
let div = (a,b) => a/b;
console.log(div(20,2))

//template literals
let name= "Basharath", age = 20;
console.log(`Hey my name is ${name} and i am ${age} yrs old`)