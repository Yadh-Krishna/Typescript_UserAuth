import "reflect-metadata";
import app from "./app";
import { connectDB } from "@infrastructure/database/connection/mongodb";
import { env } from "@infrastructure/config/env";


const startServer= async()=>{
    await connectDB();
    app.listen(env.PORT,()=>{
        console.log(`
==================================
🚀 Server Started
==================================
Port : ${env.PORT}
Mode : ${env.NODE_ENV}
==================================
`);
    })
};

startServer();
