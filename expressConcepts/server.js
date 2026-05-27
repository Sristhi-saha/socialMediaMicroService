// ->major releases -> api ->v1,v2

require('dotenv').config();
const express = require('express');
const app = express();
const configureCors = require('./config/corsConfig');
const { addTimestamp, requestLogger } = require('./middleware/customMiddleware');
const {globalErrorHandler }= require('./middleware/errorHandaler');
const {urlVersioning} = require('./middleware/apiVersioning');
const {createLateLimiter} = require('./middleware/rateLimiting');
const itemRoutes = require('./routes/item-routes');

const PORT = process.env.PORT || 3000;


//configure cors
app.use(configureCors());
//express json middleware
app.use(createLateLimiter(100,15*60*1000)); //100 request per 15 minutes
app.use(express.json());

app.use(urlVersioning('v1'));
app.use('/api/v1',itemRoutes);

app.use(requestLogger);
app.use(addTimestamp);


app.use(globalErrorHandler);

app.listen(PORT,()=>{
    console.log(`server is running on port ${PORT}`);
})