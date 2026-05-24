import mongoose, { connect } from "mongoose";

const connectDb = async () =>{

    try{

        await mongoose.connect("mongodb://localhost:27017/LoginDb");
        mongoose.set("debug",true);
        console.log("MongoDb Connected!!");
    }
    catch(error){
       console.log(error);
       process.exit();
    }

}

export default connectDb;
