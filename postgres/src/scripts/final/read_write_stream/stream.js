const { Readable, Writable, Transform} = require("node:stream");

class CustomStringStream extends Readable {

        #data;
        #sent = false;

        constructor(data){

            const serialized = JSON.stringify(data);
            const sizeInBytes = Buffer.byteLength(serialized, "utf8");
                
            super({ highWaterMark: sizeInBytes });
            this.#data = serialized
        }
        
        _read(){
            if (this.#sent) return;

            this.#sent = true;

            this.push(this.#data);
            this.push(null);
        }

        async toPromise() {
            const chunks = await this.toArray();
            return chunks.join("");
        }

    }



const writableStream = (highWaterMark, controller) => {
    return new Writable({
        objectMode: true,
        highWaterMark: highWaterMark,
        write(data, enc, cb) {
            try{
                console.log("[write]", "Write output:", data);
                cb();
            }catch(err){
                cb(err);
            }
        },
        signal: controller.signal
    });
}

const uppercaseTransformStream = (options = {
    writableHighWaterMark, 
    readableHighWaterMark
}) => {

    return new Transform({
    writableObjectMode: true,
    readableObjectMode: true,
    writableHighWaterMark: options.writableHighWaterMark,
    readableHighWaterMark: options.writableHighWaterMark,
    construct(cb) {
      this.data = '';
      cb();
    },
    transform(chunk, enc, cb) {
        try {
            this.output = chunk.map((el) => ({
                ...el,
                item: el.item.toUpperCase()
            }));
            cb(null, this.output);
        } catch (err) {
            cb(err);
        }
    },
    flush(cb) {
      try {
        // finally
        // if stream has not finiched
        // here json output
        if(this.data.length){
            this.push(this.data);
            this.data = '';
        }
      
        cb();
      } catch (err) {
        cb(err);
      }
    },
    destroy(err, callback) {
        this.data = [];
        callback(err);
    },
    final(callback) {
        try {
            console.log("[final]", "finalizing writable side");
            callback();

        } catch (err) {
            callback(err);
        }
    }
    })
}

const readableStream = (highWaterMark, signal) => {
    return new Readable({
        objectMode: true,
        highWaterMark: highWaterMark,
        construct(cb) {
            this.data = '';
            if(signal && signal.aborted){
                cb(signal.reason || new Error("Stream aborted"));  
            }
            cb();
        },
        read(size) {
            if(size){
                console.log("[read]", "Read output size:", size);
            }
        },
        signal: signal
    });
}

module.exports = { 
    CustomStringStream, 
    uppercaseTransformStream,
    writableStream,
    readableStream
};

