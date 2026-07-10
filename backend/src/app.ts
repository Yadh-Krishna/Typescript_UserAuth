import express from "express";
import cors from "cors";
import helmet from "helmet";
import cookieParser from "cookie-parser";
// import compression from "compression";
import { errorHandler } from "@presentation/middlewares/errorHandler";

const app =express();
app.use(helmet());
app.use(cors());
app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/",(_,res)=>{
    // console.log("Get Route");
    res.json({
        success:true,
        message:"User Management API"
    });
});

app.use(errorHandler);
export default app;