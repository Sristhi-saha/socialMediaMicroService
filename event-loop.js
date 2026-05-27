// what is event loop?
// event loop is a core machanism in javascript that allow to perform your non-blocking i/o opeartion 
//The event loop is the core mechanism that allows JavaScript, despite being single-threaded,
// to handle asynchronous operations without blocking the main thread. It coordinates between the call stack, Web APIs, and task queues to ensure smooth execution of both synchronous and asynchronous code.


//timers -> setTimeout, setInterval, setImmediate
//I/O -> file system, network requests, database operations
//poll -> it will retrive new i/o events , execute their callback and then sleep until the next i/o event occurs
//check -> it will check set immediate and execute their callback
//close -> it will close the event loop and exit the program
//microtask -> it will execute the microtask queue which contains promises and process.nextTick callbacks

//event loop is a infinite loop that will keep running until there are no more tasks to execute
//it will check the call stack and if it is empty it will check the task queue and execute the first task in the queue
//if there are no tasks in the queue it will check the microtask queue and execute all the tasks in the microtask queue before checking the task queue again

//timers -> pending callback -> idle, prepare -> poll -> check -> close callbacks


const fs = require('fs');
const crypto = require('crypto');

console.log('1. script start');

setTimeout(()=>{
    console.log('2. setTimeout (this is a macrotask)');
    },0)

setImmediate(()=>{
    console.log('3. setImmediate (this is a macrotask)');
})


Promise.resolve().then(()=>{
    console.log('4. promiseHooks.resolve (this is a microtask)');
})

process.nextTick(()=>{
    console.log('5. process.nextTick (this is a microtask)');
})

fs.readFile(__filename,()=>{
    console.log('6. fs.readFile callback (this is a macrotask)');
})

crypto.pbkdf2('password','salt',100000,64,'sha512',(err,key)=>{
    if (err) throw err;
    console.log('7. crypto.pbkdf2 callback (this is a macrotask cpu intensive task)');
})

console.log('8. script end');