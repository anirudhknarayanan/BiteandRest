import mongoose from "mongoose";
import dotenv from "dotenv"
dotenv.config()
console.log("URI:", process.env.MONGODB_URI);

const connectDb = async ()=>{
   try {

     await mongoose.connect(process.env.MONGODB_URI);
    console.log("✅ MongoDB Atlas Connected");
    
   } catch (error) {

     console.error("❌ MongoDB Connection Error:", error.message);
    process.exit(1);

   }
}

export default connectDb;