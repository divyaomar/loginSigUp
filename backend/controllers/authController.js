const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

//register
exports.registerUser = async (req, res) => {
    try {
        const {name, email, password} = req.body;
        //check user exist
        const userExists = await User.findOne({email});
        if(userExists){
            return res.status(400).json({message:"User already exsit"})
        }
        //hash password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        //create user

        const user = await User.create({
            name,
            email,
            password:hashedPassword
        });
        //generate token
        const token = jwt.sign(
            {id:user._id},
            process.env.JWT_SECRET,
            {expiresIn:"7d"}
        )
        res.status(201).json({
            _id:user._id,
            name:user.name,
            email:user.email,
            token
        });

    } catch (error) {
        console.log(error); // 👈 add this
    res.status(500).json({message:"Server error"})
    }
};

//login
exports.loginUser = async(req, res)=>{
    try {
        const {email, password} = req.body;
        const user = await User.findOne({email});
        if(!user){
            return res.status(400).json({message:"invalid credential"})
        }

        //check password
        const isMatch = await bcrypt.compare(password, user.password)
        if(!isMatch){
           return res.status(400).json({message:"invalid credential"}) 
        }

        //generate token
        const token = jwt.sign(
            {id:user._id},
            process.env.JWT_SECRET,
            {expiresIn:"7d"}
        );
        return res.json({
            _id: user._id,
            name:user.name,
            email:user.email,
            token
        })
    } catch (error) {
        console.log(error); // 👈 add this
    res.status(500).json({message:"Server error"})
    }
}

 








