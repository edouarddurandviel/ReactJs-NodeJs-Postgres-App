const { Readable, Writable, Transform } = require("node:stream");

class CustomStringStream extends Readable {
  #data;
  #sent = false;

  constructor(data) {
    const serialized = JSON.stringify(data);
    const sizeInBytes = Buffer.byteLength(serialized, "utf8");

    super({ highWaterMark: sizeInBytes });
    this.#data = serialized;
  }

  _read() {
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

const readableStream = (highWaterMark, signal, objectMode) => {
  return new Readable({
    objectMode: objectMode,
    highWaterMark: highWaterMark,
    construct(cb) {
      if (signal && signal.aborted) {
        cb(signal.reason || new Error("Stream aborted"));
      }
      cb();
    },
    read(size) {
      if (size) {
        console.log("[read]", "Read output size:", size);
      }
    },
    signal: signal
  });
};

const uppercaseTransformStream = (
  options = {
    writableHighWaterMark,
    readableHighWaterMark,
    objectMode
  }
) => {
  return new Transform({
    writableObjectMode: options.objectMode,
    readableObjectMode: options.objectMode,
    writableHighWaterMark: options.writableHighWaterMark,
    readableHighWaterMark: options.writableHighWaterMark,
    construct(cb) {
      this.data = [];
      cb();
    },
    transform(chunk, enc, cb) {
      try {
        this.data = chunk.map(el => ({
          ...el,
          item: el.item.toUpperCase(enc)
        }));
        cb(null, this.data);
      } catch (err) {
        cb(err);
      }
    },
    flush(cb) {
      try {
        // finally
        // if stream has not finiched
        // here json output
        if (this.data.length) {
          this.push(this.data);
          this.data = "";
        }

        cb();
      } catch (err) {
        cb(err);
      }
    },
    destroy(err, cb) {
      this.data = [];
      cb(err);
    },
    final(cb) {
      try {
        console.log("[final]", "finalizing writable side");
        cb();
      } catch (err) {
        cb(err);
      }
    }
  });
};

const writableStream = (highWaterMark, controller, objectMode) => {
  return new Writable({
    objectMode: objectMode,
    highWaterMark: highWaterMark,
    write(data, enc, cb) {
      try {
        console.log("[write]", "Write output:", data);
        cb();
      } catch (err) {
        cb(err);
      }
    },
    signal: controller.signal
  });
};

module.exports = {
  CustomStringStream,
  uppercaseTransformStream,
  writableStream,
  readableStream
};
