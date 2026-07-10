export class Logger{
    static info(message:string):void{
        console.log(`ℹ️ ${message}`);
    }
    
    static error(message:string):void{
        console.error(`❌ ${message}`);
    }
    static warn(message:string):void{
        console.warn(` ⚠️ ${message}`);
    }

}