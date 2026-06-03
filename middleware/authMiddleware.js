import jwt from "jsonwebtoken";

const authMiddleware = (req, res, next) =>{
    try{
        const authHeader = req.headers.authorization || req.headers.authrozation;
        if(!authHeader){
            return res.status(401).json({message:"Unauthorized"});
        } 

        const token = authHeader.split(" ")[1];

        const decoded = jwt.verify(
            token,
            process.env.SECRET_KEY
        );

        req.user = decoded;
        next();
    }catch(error){
        res.status(401).json({message:"Invalid token"});
    }
}

export default authMiddleware;