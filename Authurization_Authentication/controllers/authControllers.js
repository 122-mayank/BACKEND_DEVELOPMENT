import { getUserByEmail } from "../services/user.services.js";
import { hashPassword } from "../services/user.services.js";
import { createUser } from "../services/user.services.js";
import { comparePassword } from "../services/user.services.js";
import { generateToken } from "../services/user.services.js";

export const getLoginPage = (req, res) =>{
     return res.render("auth/login");
}

export const getRegisterPage = (req,res) =>{
    return res.render("auth/register");
}


export const postLogin = async (req,res) =>{

    const{email , password} = req.body;

    //Check if user exists
    const user = await getUserByEmail(email);

    console.log("UserExits: ", user);

    if(!user){
         return res.redirect('/register');
    }

    const isPasswordValid = await comparePassword(password , user.password);

    if(!isPasswordValid){
       return res.render("auth/login");
    }

    // res.cookie("isLoggedIn","true");

     //using the JWT TOKEN
     const token = generateToken({
        id:user.id,
        name:user.name,
        email:user.email,

     });

     res.cookie("access_token",token);


    return res.render("auth/dashboard");
}

export const postRegister = async (req , res) =>{

   try {
        const { fullname, email, password } = req.body;

        //  Check if user exists
        const userExists = await getUserByEmail(email);

        if (userExists) {
            console.log("User already exists");
            return res.redirect("/register");
        }

        const hashedPassword = await hashPassword(password);

        //  Create user
        await createUser({ fullname, email, hashedPassword });

        return res.redirect("/login");

    } catch (error) {
        console.log(error);
        return res.status(500).send("Internal Server Error");
    }
}



