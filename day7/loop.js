for(let i=0;i<10;i++){
    if(i==4){
        continue;
    }
    if(i==7){
        break;
    }
    console.log(i);
}


let n=125;
let c=0;
while(n%5==0){
    c++;
    n=n/5;
}
console.log("Count: ",c);


let code = -10;
do{
    console.log("Enter",code)
    code--;
}while(code>0)


