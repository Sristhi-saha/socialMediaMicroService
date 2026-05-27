

const urlVersioning=(version) => (req, res, next) => {
    if(req.path.startsWith(`/api/${version}`)){
        next();
    }else{
        res.status(400).json({
            status:'error',
            message:'Invalid API version'
        })
    }
}

const headerVersioning = (version)=>(req,res,next)=>{
    const reqVersion = req.get('Accept-Version');
    if(reqVersion === version){
        next();
    }else{
        res.status(400).json({
            status:'error',
            message:'Invalid API version'
        })
    }
}

const contentTypeVersioning = (version)=>(req,res,next)=>{
    const contentType = req.get('Content-Type');
    if(contentType === `application/vnd.myapp.v${version}+json`){
        next();
    }else{
        res.status(400).json({
            status:'error',
            message:'Invalid API version'
        })
    }
}

module.exports = {urlVersioning,headerVersioning,contentTypeVersioning};
