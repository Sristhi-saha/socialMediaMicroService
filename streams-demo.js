// stream basically object that allow us to read data from a source or write data to a destination in a continuous manner
//stream is an abstract interface and there are many types of streams in node.js such as readable stream, writable stream, duplex stream and transform stream

//can be used to read and write files, network communication, process stdin and stdout
//transform stream is a type of duplex stream that can modify the data as it is being read or written
//transfor -> zlib streams

const fs = require('fs');
const zlib = require('zlib'); // compressing and decompressing data
const crypto = require('crypto'); // encrypting and decrypting data
const { Transform } = require('stream'); // creating custom transform stream


class EncryptStream extends Transform {
    constructor(key,vector){
        super();
        this.key = key;
        this.vector = vector;
    }

    _transform(chunk,encoding,callback){
        const cipher = crypto.createCipheriv('aes-256-cbc',this.key,this.vector);
        const encrypted = Buffer.concat([cipher.update(chunk),cipher.final()]);//encrypt the chunk data
        this.push(encrypted);//push the encrypted data to the readable side of the stream
        callback(); 
    }
    
}

const key = crypto.randomBytes(32);
const vector = crypto.randomBytes(16);

const readbleStream = fs.createReadStream('input.txt');
//new gzip object to compress te data
const gzip = zlib.createGzip();
const encryptStream = new EncryptStream(key,vector);
const writableStream = fs.createWriteStream('output.txt.gz.enc');


//read -> compress ->encrypt ->write
readbleStream.pipe(gzip).pipe(encryptStream).pipe(writableStream);

console.log('file is being processed');                                                                                                                                                                                                        