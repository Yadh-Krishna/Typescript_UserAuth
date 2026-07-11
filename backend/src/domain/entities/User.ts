import { UserStatus } from "@domain/enums/UserStatus";
import { UserRole } from "@domain/enums/UserRole";
import { BaseEntity } from "./BaseEntity";

export class User extends BaseEntity {
    constructor(
        id:string | undefined,
        public name : string,
        public email: string,
        public password: string,
        public mobile?: string,
        public profileImage?: string,
        public role:UserRole=UserRole.USER,
        public status:UserStatus=UserStatus.ACTIVE,
        public isDeleted?:boolean,
        // public createdAt?:Date,
        // public updatedAt?:Date
    ) {
        super();
        this.id=id;
    }
}