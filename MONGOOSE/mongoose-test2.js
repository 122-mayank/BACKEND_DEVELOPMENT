
import mongoose  from "mongoose";

try{

    await mongoose.connect("mongodb://localhost:27017/mongoose-middleware");
    mongoose.set("debug",true);

}catch(error){

    console.log(error);
    process.exit();

}

const userSchema = mongoose.Schema({

    name:{type:String , required:true},
    email:{type:String , required: true , unique: true},
    age:{type:Number, required: true , min:5},
    // createdAt:{type : Date , default:Date.now()},
    // updatedAt:{type:Date , default:Date.now()}
},{
    timestamps:true
});

//we will use the middleware
// userSchema.pre(["updateOne", "updateMany"],function(next){
//   this.set({updatedAt : Date.now()});
// });


//step-2 create the model
const Users = mongoose.model("user",userSchema);

// await Users.create({name:"Mayank",age:21,email:"mayank@gmail.com"});

await  Users.updateOne({email:"mayank@gmail.com"},{$set:{age : 20}});

await mongoose.connection.close();