import express from "express";
import path from "path";
import {fileURLToPath} from "url";

const app = express();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(express.static(path.join(__dirname , "../public")));

app.use(express.urlencoded({extended:true}));

app.set("view engine" ,"ejs");
app.set("views" , path.join(__dirname , "../views"));

app.get("/",(req,res)=>{
  res.render('index');
});

const PORT = 4000;
app.listen(PORT , ()=>{
   console.log(`Server is listening on http://localhost:${PORT}`);
});