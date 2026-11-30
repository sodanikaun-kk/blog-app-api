import mongoose from "mongoose";

const connectDB = async()=>{
    try{
        const conn = await mongoose.connect("mongodb+srv://sodanikaun_db_user:75JnWD3Twe7mkXtv@cluster0.xaezvgv.mongodb.net/blog-api")
        console.log(`MongoDB connected on ${conn.connection.host}`)
        return conn
    }catch (error) {
        console.log(error)
        process.exit(1) //exit = wrong , (1) = true
    }
}
export default connectDB