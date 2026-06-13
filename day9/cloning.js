let fridge = {
    cdrink:"1L",
    apple:5,
    milk:"2L",
    intro:function(){
        console.log("Hello")
    },
    rack:{
        egg:4,
        chocolate:10
    }
}

//spreed operator cloning
let obj1 = {...fridge}
obj1.cdrink = "0.5L" //does not impact the original **deep
obj1.rack.egg = 9 // made a impact  **shallow
console.log(obj1)
console.log(fridge)

//object assign
let obj2 = Object.assign(fridge)
obj2.apple = 6
console.log(fridge)

//stringyfy
let obj3 = JSON.parse(JSON.stringify(fridge))
obj3.cdrink = "0.7L"
obj3.rack.egg = 20
console.log(fridge)

const loadash = require('lodash')
let obj4 = loadash.cloneDeep(fridge)
obj4.apple = 10
obj4.rack.egg = 40;
obj4.intro()
console.log(fridge)