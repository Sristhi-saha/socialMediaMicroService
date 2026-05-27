


const redis = require("redis");

const client = redis.createClient({
    host:'localhost',
    port: 6379
})

//event listener
client.on('error',(error)=>console.log('Redis client error occur',error))

async function redisConnection(params) {
    try{
        await client.connect()
        console.log('connected to redis');

        await client.set("key","sristhi")

        const extractValue = await client.get("key");
        console.log(extractValue)

        const deleteCount = await client.del("key")

        const extract = await client.get('key');
        console.log(deleteCount,extract);

        await client.set('count',"100");
        const incr = await client.incr('count');
        console.log(incr)

        const drc = await client.decr('count');
        console.log(drc);

    }catch(e){
        console.log(e)
    }finally{
        await client.quit()
    }
}

redisConnection()
