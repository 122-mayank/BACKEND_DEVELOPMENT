    import mongoose  from "mongoose";

    //step - 1 to connect with mongo db server
    try{
           await mongoose.connect("mongodb://localhost:27017/mongoose-database");
           mongoose.set("debug",true);
    }catch(error){
          console.log(error);
          process.exit();
    }

    //step -2 create the schema
    const userSchema = mongoose.Schema({
       name:{type:String, required:true , unique:true},
       email:{type:String , required:true , unique:true},
       age:{type:Number , required:true , min:5},
       createdAt:{type :Date , default:Date.now()},
    });

    /*step 3 : creating the model ---> below the one parameter is 'user' which is 
    the collection name but in data base we see the in plural format*/ 
    const users = mongoose.model("user",userSchema);

    await users.create({name:"Mayank",age:21,email:"mayank@gmail.com"});

    await mongoose.connection.close();
    