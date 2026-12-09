import userModel from "../molels/UserModel";
import userModel from "../molels/UserModel";
import { GenerateToken } from "../utilits/GenerateToken";

export const Register = async (req,res,next)=> {
    let {name, email, password, role} = req.body
    try{
        email = email.toLowerCase()
        const exist = await userModel.findOne({email})
        if(exist) return res.status(401).json({message:"email already exist"});

        const User = await userModel.create({name, email,password});
        const token =  GenerateToken (User_id)
        res.status(201).json(token)
    }catch(err){
        next(err)
    }

}



export const Login = async (req,res,next )=>{

    let {email,password} = req.body

    try{
        email = email.toLowerCase();
        const user = await userModel.findOne({email});
        if(!user || (user.comparePassword('password'))){
            return res.status(401).json({message:"invailed email or password"})
        }

        const token = GenerateToken(User_id);
        res.status(201).json({token})


    }catch(err){
        next(err)
    }
}