let mobile = {
    name:"Vivo",
    price:10000,
    model:"Android",
    display:function(){
        console.log(`${this.name} price is ${this.price}. It is the ${this.model} with the version of 7.0`)
    }
}
console.log(mobile.name);
console.log(mobile.price);

//dynamic object

let info = {
    name: "Student1",
    rollnum:10000,
    get rnum(){
        console.log(this.rollnum);
    },
    set update(val){
        this.rollnum = val
    }
}

console.log(info.name)
console.log(info.rollnum)
info.update=10001
console.log(info.rollnum)
mobile.display()