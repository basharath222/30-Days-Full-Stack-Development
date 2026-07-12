import sample1Model from "../models/sample1Model.mjs";

const createSample1User = async(req,res)=>{
    try {
        let data = req.body;
        const stored = await sample1Model.create(data);
        res.send({
            status:"okay",
            data:stored
        })
    } catch (error) {
        res.send({
            status:"Failed",
            data:error
        })
    }
}

export {createSample1User};