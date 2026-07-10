import { UserRole } from "@domain/enums/UserRole";
import mongoose,{InferSchemaType, model, HydratedDocument,Schema } from "mongoose";
import { UserStatus } from "@domain/enums/UserStatus";

export const UserSchema = new Schema(
    {
        name:{
            type:String,
            required:true,
            trim:true,
        },
        email:{
            type:String,
            required:true,
            unique:true,
            lowercase:true,
            trim:true,
        },
            password: {
        type: String,
        required: true,
        select: false,
        },

        mobile: {
        type: String,
        default: null,
        },

        profileImage: {
        type: String,
        default: null,
        },

        role: {
        type: String,
        enum: Object.values(UserRole),
        default: UserRole.USER,
        },

        status: {
        type: String,
        enum: Object.values(UserStatus),
        default: UserStatus.ACTIVE,
        },

        isDeleted: {
        type: Boolean,
        default: false,
        },
    },
    {
    timestamps: true,
    versionKey: false,
  }
);

export type UserSchemaType= InferSchemaType<typeof UserSchema>;
export type UserDocument=HydratedDocument<UserSchemaType>;
export const UserModel = model<UserSchemaType>("User",UserSchema);