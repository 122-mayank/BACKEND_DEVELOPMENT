import {MongoClient} from "mongodb";

const client =  new MongoClient("mongodb://localhost:27017");

await client.connect();


console.log("Connected to MongoDB");

const db = client.db('mongodb_nodejs_db');
const userCollection = db.collection('users');

// userCollection.insertOne({name:"Rahul" , age:22});

// userCollection.insertMany([
//     { name:"Kunal Pandey" , role:"user", age:23},
//     {name:"Rohit Sharma" , role:"user", age:22},
//     {name:"Krishna Dwivedi" , role:"user", age:21},
//     {name:"Mukul" , role:"user", age:23}
// ])


// userCollection.insertOne({name:"Hemant",role:"admin",age:31});


//Read 

// const user = userCollection.find();
// console.log(user);

// for await(const userValue of user){
//      console.log(userValue);
// }

// const oneval = await userCollection.findOne({name:"MayankSaini"});
// console.log(oneval);
// console.log(oneval._id.toHexString());

//Update

// await userCollection.updateOne({name:"Mukul"},{$set:{age :30}});

//Delete

//  await userCollection.deleteOne({name:"Mukul"});




const result = await userCollection.deleteMany({role:"user"});
console.log(`${result.deletedCount} documents deleted. `);

