import { languageSupport } from "./constant.js";
import { MESSAGE_DATA } from "../language/english.js";
import envVars from "../envconfig/envVars.js";
import jwt from 'jsonwebtoken'

//create jwt token
export const createJwtToken = async(data) => {
    try{
         const token =  jwt.sign(data,envVars.JWT_SECRET , {expiresIn:"1d"});
         return token;
    }
    catch(error){
        throw new Error(error.message)
    }
}



export const getMessage = async(language,message)=>{
    if (language==languageSupport.english) {
        const englishMessage = await MESSAGE_DATA[message];
        return englishMessage;
    }else{
        const otherMessage = await MESSAGE_DATA[message];
        return otherMessage;
        
    }
} 
