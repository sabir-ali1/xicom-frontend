import mongoose from "mongoose";


const connectDb = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URL);
        console.log("db is connected successfull");
        
    } catch (error) {
        console.log("db is not connected");
        
    }
}


export default connectDb;