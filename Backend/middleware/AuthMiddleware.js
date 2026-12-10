const jwt = require('jsonwebtoken');
const protect = async (req, res, next) => {
    try{
    const token = req.cookies.token;
    if (!token) {
        return res.status(401).json({ message: 'Do Login first'});
    }

    const decoded=await jwt.verify(token, process.env.JWT_SECRET);
    req.user=decoded;
    next();
    }

     catch(error){
        res.status(401).json({
            message: "Internal Server Error"
        })
    }
}
module.exports={protect}