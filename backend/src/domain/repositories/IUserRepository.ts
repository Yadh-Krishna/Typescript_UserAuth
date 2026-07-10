import { IBaseRepository } from "./IBaseRepository";
import { User } from "@domain/entities/User";

export interface IUserRepository extends IBaseRepository<User>{
    findByEmail(id:string):Promise<User | null>;
    findByMobile(mobile:string):Promise<User | null>;
}