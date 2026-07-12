function homepage(req,res){
    res.send("Welcome to our website please login through query param");
}
function userSignin(req,res){
    const signinQuery = req.query;
    res.send({
        name:signinQuery.name,
        status: "Successfully Signed Up"
    })
}
function userLogin(req,res){
    const loginpath = req.params;
    res.send({
        name: loginpath.name,
        password: loginpath.password
    })
}
export {homepage,userSignin,userLogin};