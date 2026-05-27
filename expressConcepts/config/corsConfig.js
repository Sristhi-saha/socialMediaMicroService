const cors = require('cors');

const configureCors = () => {
    //origin->which tell which you want to allow to access your server and which method you want to allow and which header you want to allow
    return cors({
        origin: (origin, callback) => {
            const allowedOrigins = ['http://localhost:3000', 'http://localhost:3002'];

            if (!origin || allowedOrigins.includes(origin)) {
                callback(null, true);//giving permissions so that req can be allowed 
            } else {
                callback(new Error('Not allowed by CORS'));
            }
        },
        methods: ['GET', 'POST', 'PUT', 'DELETE'],//which method you want to allow
        allowedHeaders: ['Content-Type', 'Authorization', 'Accept-Version'],//which header you want to allow
        credentials: true,//which allow to send cookies and other credentials in the request
        optionsSuccessStatus: 200,//which is the status code that will be sent when the preflight request is successful
        exposedHeaders: ['Content-Length', 'X-Knowledge-Base-Version'], //which header you want to expose to the client
        preflightContinue: false,//which is the status code that will be sent when the preflight request is successful
        maxAge: 86400//which is the time in seconds that the preflight request can be cached by the browser
    })
}

module.exports = configureCors;