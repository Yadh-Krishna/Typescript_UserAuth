export interface IBaseRepository<T>{
    create(data:Partial<T>):Promise<T>;
    findById(id:string) :Partial<T |null>;
    findOne(filter:Partial<T>):Promise<T |null>;
    findAll(filter:Partial<T>):Promise<T[]>;
    update(id:string,data:Partial<T>):Promise<T | null>;
    delete(id:string):Promise<void>;
    count(filter?: Record<string, unknown>): Promise<number>;
}