//map: iterate all values: map is a transformer. It takes whatever value you return inside the callback and puts it into a brand-new array at that exact index.

// If you return val * 10, the new array gets val * 10.

// If you return "pizza", the new array will just be a bunch of "pizza" strings.

let nums = [1,2,3,4,5,6,7,8,9]
nums.map((val,ind,arr)=>{
    return arr[ind] = val*10;
})
console.log(nums)

//filter
// filter is a gatekeeper. It doesn't care what the value is; it only cares if your callback returns true (keep it) or false
let fil = nums.filter((val,ind,arr)=>val%20==0)
console.log(fil)

let sum = nums.reduce((acc,val) =>
     acc+val,10
)
console.log(sum)

//some,every,forEach

//hosting
console.log(a)
var a=9;

//rest operator

let fun = (a,...b)=>{
    let sum = a
    for(let i=0;i<b.length;i++){
        sum+=b[i]
    }
    return sum;
}
let s= fun(1,2,3,4,5,6,7,8,9)
console.log(s)