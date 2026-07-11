
import { verifyJWTToken } from "../services/user.services.js";

export const verifyAuthentication = (req,res,next)=>{

    const token = req.cookies.access_token;
    if(!token){
        req.user = null;
        return next();
    }

    try{

        const decodedToken = verifyJWTToken(token);
        req.user = decodedToken;
        console.log("REQ:User"+req.user);
        
    }catch(error){
        req.user = null;
    }

    return next();

}

