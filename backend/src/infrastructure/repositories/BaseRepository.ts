import {Model} from "mongoose";
import { IBaseRepository } from "@domain/repositories/IBaseRepository";


export abstract class BaseRepository <TEntity> implements IBaseRepository<TEntity>{
    protected constructor(
        protected readonly model:Model<TEntity>
    ){}

    async create(data: Partial<TEntity>): Promise<TEntity> {
        const document= await this.model.create(data);
        return document.toObject() as TEntity;
    }

    async findById(id: string): Promise<TEntity | null> {
        return await this.model.findById(id).lean() as TEntity |null;         
    }

    async findAll(filter: Partial<TEntity>): Promise<TEntity[]> {
         return await this.model.findById(filter).lean() as TEntity[];
    }

    async findOne(filter: Partial<TEntity>): Promise<TEntity | null> {
        return await this.model.findById(filter).lean() as TEntity | null;
    }

    async update(id: string, data: Partial<TEntity>): Promise<TEntity | null> {
        return await this.model.findByIdAndUpdate(id,data,{
            new:true,
            runValidators:true,
        }).lean() as TEntity | null;
    }

    async count(filter?: Record<string, unknown>): Promise<number> {
        return await this.model.countDocuments(filter) as number;
    }

    async delete(id: string): Promise<void> {
        await this.model.findByIdAndDelete(id).exec();
    }


}


