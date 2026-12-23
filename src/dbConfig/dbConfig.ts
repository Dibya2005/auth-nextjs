import mongoose from "mongoose"
export async function
  connectDB() {
    try{
      await mongoose.connect(process.env.MONGO_URI !)
      const connection=mongoose.connection;
      connection.on("connected",()=>{
        console.log("MongoDB connected successfully")
      })
      //for err 
      connection.on("error", (err) => {
  console.log("MongoDB connection error. Please make sure MongoDB is running. " + err);
  process.exit();
});


    }
    catch(err){
      console.error("Error connecting to MongoDB:", err)
    }
  }