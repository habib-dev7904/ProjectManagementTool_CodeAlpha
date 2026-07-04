const jwt = require("jsonwebtoken");


const authMiddleware = (req,res,next)=>{


    const token = req.headers.authorization;


    if(!token){

        return res.status(401).json({
            message:"No token provided"
        });

    }


    try{


        const realToken = token.split(" ")[1];


        const decoded = jwt.verify(
            realToken,
            "secretkey"
        );


        req.user = decoded;


        next();



    }catch(error){


        res.status(401).json({

            message:"Invalid token"

        });


    }


};


module.exports = authMiddleware;