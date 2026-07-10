import mongoose from "mongoose";
import {env} from "@infrastructure/config/env"

export const connectDB =async():Promise<void>=>{
    try{
        await mongoose.connect(env.MONGO_URI);
        console.log("MongoDB Connected");
    }catch(error){
        console.log("MongoDB Connection Failed!!");
        console.log(error);
        process.exit(1);
    }
}