import mongoose from "mongoose";
import envVars from "../envconfig/envVars.js";

const dbUrl = `mongodb://${envVars.DB_HOST}:${envVars.DB_PORT}/${envVars.DB_NAME}`

const connect = mongoose.connect(dbUrl,{
    useNewUrlParser:true,
    useUnifiedTopology:true,
}).then(()=> console.log("Mongodb connected succesfully!!"))
.catch((error) => console.log("Error in Mongodb connection",error));

export default connect;