let arr = ["hello",'B',12,true]
console.log(arr)
arr[0] = "worlds";
console.log(arr)
delete arr[1]
console.log(arr)

//methods
console.log(arr.length)
let str = arr.join("-");
console.log(str)

arr.push("hello")
console.log(arr)
let val = arr.pop()
console.log(arr)
console.log(val)

arr.unshift("declare")
console.log(arr)
arr.shift()
console.log(arr)

