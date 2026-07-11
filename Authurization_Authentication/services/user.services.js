import Users from "../script/models/register_sec.js";
// import bcrypt from "bcryptjs";
import argon2 from "argon2";
import jwt from "jsonwebtoken";

export const getUserByEmail = async(email) => {
    return await Users.findOne({email});
};

export const createUser = async({fullname , email , hashedPassword }) =>{

    return await Users.create({
        name:fullname,
        email :email,
        password:hashedPassword
    });
};

export const hashPassword = async(password)=>{
    //  return await bcrypt.hash(password , 10);   
    return await argon2.hash(password);
} 

export const comparePassword = async(password , hash)=>{
    //  return await bcrypt.compare(password , hash);
    return await argon2.verify(hash , password);
}


export const generateToken = ({id ,name , email})=>{
    return jwt.sign({id ,name , email} , process.env.JWT_SECRET,{
        expiresIn:"30d"
    });
}


//verify JWTToken
export const verifyJWTToken = (token )=>{
     return jwt.verify(token , process.env.JWT_SECRET);
}