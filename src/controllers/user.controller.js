const profile = (req,res)=>{
    res.json({
        message:"Perfil privado",
        user:req.user
    })
}

const adminPanel = (req,res)=>{
    res.json({
        message:"Bienvenido admin"
    })
}

module.exports = {
    profile,
    adminPanel
}

