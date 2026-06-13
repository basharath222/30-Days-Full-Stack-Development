let details = {
    name:"student 1",
    course: "FSD",
    fee:1000,
    status:"pass"
}

//for in loop
for(let key in details){
    console.log(key+" : "+details[key])
}

console.log(Object.keys(details))
console.log(Object.values(details))
console.log(Object.entries(details))

//value&reference

let fridge = {
    cdrink:"1L",
    apple:5,
    milk:"2L"
}

//shallow copy/cloning
//refernce type : object, array

let refridgerator = fridge;
refridgerator.cdrink = "0.5L"
console.log(fridge)


//value type: primitive
//deep cloning
let money = 10000;
let Umoney = money;
Umoney = 60000;
console.log(money)