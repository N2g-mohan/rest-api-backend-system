import User from "../models/user.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

export const signupUser = async (req,res) => {
    try{
        const {name,email,password} = req.body;
        //check user
        const userExists = await User.findOne({email});
        if(userExists){
            return res.json({message:"User already exists"});
        }

        // hassPassword
        const hassPassword = await bcrypt.hash(password,10);
        await User.create({
            name,
            email,
            password:hassPassword
        });

        res.json({message:"User created"});
        
    }catch(error){
        res.json({message:"server error"});
    }
}


export const loginUser = async (req,res) => {
    try{
        const {email,password} = req.body;

        const userExist = await User.findOne({email});
        if(!userExist){
            return res.status(400).json({message:"user not registerd"});
        }

        const isMatch = await bcrypt.compare(password,userExist.password);
        if(!isMatch){
            return res.json({message:"Invalid message"});
        }

        const token = jwt.sign(
            {id: userExist._id, role: userExist.role},
            process.env.SECRET_KEY,
            {expiresIn: "7d"}
        );

        res.json({message:"Login success",
            token,
            user: {
                id: userExist._id,
                name: userExist.name,
                email: userExist.email,
                role: userExist.role
            }
        });
    }catch(error){
        res.json({message:"server error"});
    }    
}

export const getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select("-password");

    res.json(users);

  } catch (error) {
    res.json({ message: "Server error" });
  }
};