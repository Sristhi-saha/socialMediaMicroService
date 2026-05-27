//objects -> handle raw binary data buffer is fixed length its efficient for handling binary data and can be used to read and write files, network streams, and other types of data.

//buffer is a global object in node.js and its not available in browser environment

//buffer is a class in node.js and it is used to create buffer objects

//file system operation,cryptography,image processing

const buffOne = Buffer.alloc(10);//it will allocate a buffer of 10 bytes and initialize all with 0
console.log(buffOne);

const buffTwo = Buffer.from('hello world');//it will create a buffer from the string 'hello world'
console.log(buffTwo);

const bufferThree = Buffer.from([1,2,3,4,5]);//it will create a buffer from the array of bytes [1,2,3,4,5]
console.log(bufferThree);

buffOne.write('hi');//it will write the string 'hi' to the buffer and return the number of bytes written
console.log(buffOne.toString(),bufferThree[0]);

console.log(buffTwo.slice(0,4).toString());

const concatBuffs = Buffer.concat([buffOne,buffTwo]);

console.log(concatBuffs.toString());

console.log(concatBuffs.toJSON());