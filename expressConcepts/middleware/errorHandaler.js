
//we will create error class

class APIError extends Error{
    constructor(message,statusCode){
        super(message);
        this.statusCode = statusCode;
        this.name = 'APIError';
    }
}

const asyncHandler = (fn) => (req, res, next) =>
    Promise.resolve(fn(req, res, next)).catch(next);

const globalErrorHandler = (err,req,res,next)=>{
    console.error(err.stack);
    if(err instanceof APIError){
      return res.status(err.statusCode).json({
        status:'error',
        message:err.message
      })
    }

    //handle validation error
    if(err.name === 'ValidationError'){
        return res.status(400).json({
            status:'error',
            message:'Validation Error',
        })
    }else{
        return res.status(500).json({
            status:'error',
            message:'Internal Server Error'
        })
    }
}


module.exports = {APIError,asyncHandler,globalErrorHandler};