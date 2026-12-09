import jwt from 'jsonwebtoken';
import userModel from '../molels/UserModel';
export const protect = async (req, res, next )=>{
    const token = req.headers.authorization?.split(" ")[1];
    console.log(req.headers.authorization)

    next()
}
