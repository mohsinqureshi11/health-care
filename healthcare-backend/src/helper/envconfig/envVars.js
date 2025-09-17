import dotenv from "dotenv";
dotenv.config();

const envVars = {
    PORT:process.env.PORT,
    DB_PORT: process.env.DB_PORT,
    DB_HOST: process.env.DB_HOST,
    DB_NAME: process.env.DB_NAME, 
    JWT_SECRET:process.env.JWT_SECRET,
}

    export default envVars;