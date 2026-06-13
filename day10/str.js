    //      0B-9  1a-8  2s-7  3h-6  4a-5  5r-4  6a-3  7t-2  8h-1
let user = "Basharath";
        //  012345678
console.log(user.charAt(5))
console.log(user.slice(-4,-1)) // Both +ve and -ve indices support
console.log(user.toLowerCase())
console.log(user.toUpperCase());
console.log(user.substring())  // only +ve, not negative
console.log(user.substr(0,4))
console.log(user.endsWith("h"))
console.log(user.includes("rat"))
console.log(user.indexOf("t"))