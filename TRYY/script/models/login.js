import mongoose from "mongoose";

const userData = new mongoose.Schema({

    name:{type:String , require:true},
    email:{type: String , require:true},
    password:{type: String , require:true}

});

const User = mongoose.model("Login",userData);

export default User;