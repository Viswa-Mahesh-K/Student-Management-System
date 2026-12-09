import {rateLimit} from "express-rate-limit"
const aiRateLimiter =rateLimit({
    //time limit:1 minute
    windowMs: 1*60*1000,
    //allow only 5 requests
    limit:5,
    //send rate limit information in headers
    standardHeaders:true,
    //disable old headers
    legacyHeaders:false,
    //message after reaching the limit
    message:{
        success:false,
        message:"too many AI requests, pLease try again later."
    }
});
export default aiRateLimiter;