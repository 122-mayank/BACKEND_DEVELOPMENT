import express from "express"; 
import path from "path";
import { fileURLToPath } from "url";
import { authRouter } from "../routes/auth.routes.js";
import cookieParser from "cookie-parser";
import connectDB from "./config/db.js";

import dotenv from "dotenv";
import { verifyAuthentication } from "../middlewares/verify-auth-middleware.js";

dotenv.config();

console.log(process.env.JWT_SECRET);
 
const app = express();  

//filename and dirname 
const __filename = fileURLToPath(import.meta.url); 
const __dirname = path.dirname(__filename);


app.use(cookieParser());

app.use(verifyAuthentication);

await connectDB();

app.use(express.urlencoded({extended:true}));

app.set("view engine" , "ejs");
app.set("views", path.join(__dirname , "../views"));

app.get("/",(req,res)=>{
     try{
          
          let isLoggedIn = req.cookies.isLoggedIn  === "true";
          return res.render("index" , {isLoggedIn});
          
     }catch(error){
           console.log(error);
           return res.status(500).send("Internal Server error")
     }
   
});

app.use(authRouter);

const PORT = 4001;
app.listen(PORT , ()=>{
     console.log(`Server is listening on http://localhost:${PORT}`);
});

