import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import connectDb from "./config/db.js";
import User from "./models/login.js";

const app = express();

await connectDb();

app.use(express.urlencoded({extended:true}));

const __filename = fileURLToPath(import.meta.url); 
const __dirname = path.dirname(__filename);

app.set('view engine' , 'ejs');
app.set("views",path.join(__dirname , "../views"));

app.get('/',(req,res)=>{
     res.render('index');
});

app.post('/submit-form',async(req,res)=>{
     console.log(req.body);

     const{email , password , name} = req.body;

     await User.create({
          name:name,
          email:email,
          password:password
     });

     const allData = await User.find();
     
     res.render('login' ,{name , email , password});
});


const PORT = 4003;
app.listen(PORT , ()=>{
     console.log(`Server is listening on http://localhost:${PORT}`);
});