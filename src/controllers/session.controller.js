const getSession = (req,res)=>{
    res.json(req.session);
}

module.exports = {
    getSession
}