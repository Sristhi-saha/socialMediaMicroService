const rateLimit = require('express-rate-limit');

const createLateLimiter = (maxRequests,time)=>{
    return rateLimit({
        windowMs: time, // 15 minutes
        max: maxRequests, // limit each IP to 100 requests per windowMs
        message: 'Too many requests from this IP, please try again after some time', // message to send when rate limit is exceeded
        standardHeaders: true, // send rate limit header information in the response
        legacyHeaders: false, // disable the `X-RateLimit-*` headers
    })
}

module.exports = {createLateLimiter};