const jwt= require('jsonwebtoken');

const authMiddleware= (req,res,next)=>{
    const token =req.headers['authorization'];

    const bearerToken = token && token.split(' ')[1];

    if(!bearerToken){
        return res.status(401).json({message:"No token provided"});
    }
    jwt.verify(bearerToken, 'your_secret_key',(err,user)=>{
        if(err){
            return res.status(403).json({message:err.message});
        }
        else{
            req.user=user;
            next();
        }
    })
}

const authorizationRole=(...roles)=>{
    return( req,res,next)=>{
        if(!roles.includes(req.user.role)){
            return res.status(403).json({message:"You do not have permission to perform this action"});
        }
        next();
    };


};
module.exports={authMiddleware, authorizationRole};
