import mongoose from "mongoose";

const connectDb = async () => {

try{

    await mongoose.connect("mongodb://localhost:27017/authen_Db");
    mongoose.set("debug",true);
    console.log("MongoDb connected");

}catch(error){
    console.group(error);
    process.exit();
}

}

export default connectDb;
