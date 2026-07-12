function userDetail(req,res){
    res.send({
        name:"Basharath",
        clg:"SIT",
        age:20
    });
}
function createUser(req,res){
    let data = req.body;
    console.log(data);
    res.send(data);
}
const obj = {
    "india":"I am from India",
    "china":"I am from China",
    "korea":"I am from Korea",
}
function getCountry(req,res){
    const paramData  = req.params;
    const queryData = req.query;
    console.log(queryData);
    res.send({"status":"ok",content:obj[paramData.name],name:queryData.name,role:queryData.role});
}

export {userDetail,createUser,getCountry};