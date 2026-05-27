const redis = require('redis')

const client = redis.createClient({
    host:"localhost",
    port:6379
})

//event listener
client.on("error",(error)=>console.log("redis client error occur"))


async function redisDataStructure(params) {
    try{

        await client.connect()
        //strings ->SET(STRORE A STRING VALUE WITH A KEY),GET(FOR EXTRACTING) ,MSET(MULTIPLE SET IN KEY VALUE PAIRS).MGET(EXTRACT MULTIPLE KEY)
        await client.set("user:name","sristhi");
        const name = await client.get("user:name")

        await client.mSet({user:"se",home:"naihati"})
        const [user,home] = await client.mGet(["user","home"]);//destructure

        //lists ->LPUSH(insert element at beggining of the list),RPUSH(insert at the end of the list) ,LRANge(retrieve element from spscific range),LPOP(remove and retur the first element),RPOP(remove and return the last element of the list)
        // await client.lPush('notes',['notes1','notes2','notes3']);
        const extractALLNotes = await client.lRange('notes',0,-1);

        const firstTask = await client.lPop('notes');

        //sets -> SADD(add one or more members to sets) , SMEMBERS(retrieve all the lelemnts of set),SISMEMBER(is particular member is present or not) , SREM(remove one or more members from sets)
        await client.sAdd('user:nickname',['jogn','varun','xys']);
        const extract =  await client.sMembers("user:nickname");
        console.log(extract)
        const isVarun = await client.sIsMember('user:nickname','varun');
        console.log(isVarun)
        
        await client.sRem('user:nickname','xys');
        const extracts = await client.sMembers("user:nickname");
        console.log(extracts)

        //sorted sets -> exah elements in the sorted sets has a scored associated with them
        //ZADD,ARANGE,ZRANk(position in the sorted set),ZREM(remove element)

        await client.zAdd

    }catch(e){
        console.log(e)
    }finally{
        client.quit()
    }
}

redisDataStructure()