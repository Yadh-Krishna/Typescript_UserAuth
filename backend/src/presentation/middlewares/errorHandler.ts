import {NextFunction, Request, Response} from "express";
import { AppError } from "@shared/errors/AppError";
import { HttpStatus } from "@shared/constants/httpStatus";

export const errorHandler=(
    error:Error,
    req:Request,
    res:Response,
    next:NextFunction
):void=>{
    if(error instanceof AppError){
        res.status(error.statusCode).json({
            success:false,
            message:error.message
        });
        return;
    }
    console.error(error);
    res.status(HttpStatus.INTERNAL_SERVER_ERROR).json({
        success:false,
        message:"Internal Server Error"
    });
};