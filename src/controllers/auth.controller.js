const User = require("../models/User");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const register = async(req,res)=>{
    const {name,email,password} = req.body;

    const userExists = await User.findOne({email});

    if(userExists){
        return res.status(400).json({
            message:"Usuario ya existe"
        });
    }

    const hashedPassword = await bcrypt.hash(password,10);

    const newUser = await User.create({
        name,
        email,
        password:hashedPassword
    });

    res.status(201).json(newUser);
};

const login = async(req,res)=>{
    const user = req.user;

    const token = jwt.sign(
        {
            userId:user._id,
            role:user.role
        },
        process.env.JWT_SECRET,
        {
            expiresIn:"1h"
        }
    );

    res.cookie("authToken", token,{
        httpOnly:true,
        sameSite:"Lax",
        secure:false
    });

    res.json({
        message:"Login exitoso",
        token
    });
};

const logout = (req,res)=>{
    req.session.destroy(()=>{
        res.clearCookie("authToken");

        res.json({
            message:"Logout exitoso"
        });
    });
};

module.exports = {
    register,
    login,
    logout
};