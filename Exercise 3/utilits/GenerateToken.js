import jwt from "jsonwebtoken";


export const GenerateToken = (user_id)=>{
    return jwt.sign({id:user_id}), process.env.JWT_SECRET,{
        expiresin :"5d"
    }
}