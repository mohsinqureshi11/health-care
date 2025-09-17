import jwt from 'jsonwebtoken';
import envVars from '../envconfig/envVars.js';

const authMiddleware = async(req, res, next) => {
    try{
    let token = req.headers["X-access-token"] || req.headers.authorization;
    if(!token){
        res.status(401).send({
            status:false,
            message: "Required authorization header not found"
        });
        return;
    }

    if(token.startsWith("Bearer ")){
        token = token.slice(7,token.length);
    }

    const isverified = jwt.verify(token, envVars.JWT_SECRET, (error, decoded) => {
        if(error){
            res.status(401).send({
                status:false,
                message:"Token is not valid"
            })
        }
        else{
            req.user = decoded;
            //fist outhorasation
            // if(user.roll=='user'){
            //     console.log("this is id was user roll ");
            // }
            next();
        }
    })
}catch(error){
    console.log(error)
    return res.send({
        status:false,
        message:error.message
    })
}
}






export default authMiddleware;