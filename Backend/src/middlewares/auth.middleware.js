const User = require('../models/user.model');

const Blacklist = require('../models/blacklist.model');

const redis = require('../config/cache.js');

const jwt = require('jsonwebtoken');



async function authUser(req, res, next) {
    const token = req.cookies.token;

    if(!token) {
        return res.status(401).json({
            message: 'No token provided'
        });
    }
        const blacklistedToken = await redis.get(token);

        if (blacklistedToken) {
            return res.status(401).json({
                message: 'Token is blacklisted'
            });
        }

    try{
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded;
    }catch (error) {
        return res.status(401).json({
            message: 'Invalid token'
        });
    }
}

module.exports = authUser;