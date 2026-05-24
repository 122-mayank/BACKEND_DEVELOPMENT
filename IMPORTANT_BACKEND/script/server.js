import express from "express";
import { PORT } from "./env.js";
import path from "path";
import { fileURLToPath } from "url";
const app = express();

// // es modules --> it does not need the async function to wrap the code i=in await
// const response = await fetch("https://jsonplaceholder.typicode.com/todos/1");
// const json = await response.json();
// console.log(json);

// console.log(import.meta.filename);
// console.log(import.meta.dirname);

// const HTMlPath = path.join(import.meta.dirname,"../views");
// app.use(express.static(HTMlPath));

// const cssPath = path.join(import.meta.dirname,"../style");
// app.use(express.static(cssPath));

// app.use(express.urlencoded());

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);


app.set('view engine' , 'ejs');
app.set('views',path.join(__dirname , '../views'));


// app.get('/',(req,res)=>{
//     res.sendFile(path.join(HTMlPath,"index.html"));
// });

// app.post("/contact",(req,res)=>{
//     // console.log(req.query); // it writes when the get request is there
//     console.log(req.body); // it writes when the post request is there
//     // res.send("OK");
//     res.redirect("/");
// });

 
// query parameters
app.get('/product',(req,res)=>{
    console.log(req.query);
    res.send(`<h1>User search for product ${req.query.page} ${req.query.limit} Page </h1>`)

});

// it is a dynamic url 
app.get("/profile/:username",(req,res)=>{

    console.log(req.params); //gives the output what u type in the address bar after the profile it is dynamic url
    res.send(`<h1>My User name is ${req.params.username}</h1>`);

});


// slug is used for the unique identifier
app.get("/profile/:username/article/:slug",(req,res)=>{

    const formattedSlug = req.params.slug.replace(/-/g , " ");

    console.log(req.params); //gives the output what u type in the address bar after the profile it is dynamic url
    res.send(`<h1> Article  ${req.params.username} by ${formattedSlug}</h1>`);
    

});

app.get('/',(req,res)=>{
 
    //  console.log(import.meta.dirname); // print the directory name 
    //  console.log(import.meta.url); print the directory name with file name

    // make the instance 
    // const __filename = new URL(import.meta.url).pathname; // it give the path of the project 
    // console.log(__filename);

    //serving the files of html 
    const homePagePath = path.join(import.meta.dirname,"../views","index.html"); 
    
    res.sendFile(homePagePath);
});


// app.get("/",(req, res)=>
//    res.send("<h1>Hello World!!</h1>")
// );
 
// app.get('/about',(req,res)=>
//     res.send("<h1>Hello about page</h1>")
// );

// app.get('/contact',(req,res)=>
//     res.send("<h1>Hello Contact Page</h1>")
// );

// console.log(process);

// const PORT = 3003;
// const PORT = process.env.PORT || 3000;


app.get('/next',(req,res)=>
     res.render('next')
);

// app.use((req,res)=>{
//     return res.status(404).sendFile(path.join(HTMlPath,"404.html"));
// });

app.listen(PORT , ()=>{
     console.log(`Server is running  on ${PORT}`);
});