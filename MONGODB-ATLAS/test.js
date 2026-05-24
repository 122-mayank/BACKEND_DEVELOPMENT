import mongoose from "mongoose";

mongoose.connect("mongodb+srv://admin:%4012Apple@cluster0.bfkwsgl.mongodb.net/myDataBase")
.then(() => console.log("Connected to MongoDB"))
.catch(err => console.log(err));

const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  age: Number
});

const User = mongoose.model("User", userSchema);

const createUser = async () => {
  const newUser = new User({
    name: "Mayank",
    email: "mayank@example.com",
    age: 21
  });

  await newUser.save();
  console.log("User inserted!");
};

createUser();