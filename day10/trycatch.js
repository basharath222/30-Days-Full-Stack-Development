let arr = [1,2,3,5,6]
try{
    let val = 100
    if(val<0 || val>arr.length){
        throw new Error("Cannot access the index")
    }
    console.log(arr[val])
}
catch(error){
    console.log("error : ",error)
}
console.log("hello")
console.log("hello")
console.log("hello")
console.log("hello")

try{
    console.log(JSON.parse(`{"name":"Basharath"}`))
}
catch(error){
    console.log("Error")
}
