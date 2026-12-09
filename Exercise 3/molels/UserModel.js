import mongoose, { mongo } from "mongoose";
import bcrypt from 'bcrypt';

const UserSchema = new mongoose.Schema({
    name:String,
    email:{type:String,unique:true},
    password : String,
    role: {
        type:String,
        enum: ["user","admin"],
        default: "user"
    }
})

UserSchema.pre("save",async function () {

   if(!this.isModified("password")) return next();
   const salt = await bcrypt.genSalt(10);
   this.password = await bcrypt.hash(this.password, salt)
})

UserSchema.method.confirmPasword = function(inputPassword){
    return bcrypt.compare(inputPassword,this.password)
}

const userModel = mongoose.model("user", UserSchema)

export default userModel;