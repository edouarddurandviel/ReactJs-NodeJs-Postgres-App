const { EventEmitter } = require("node:events");

class CustomDuplex extends EventEmitter {
  constructor({ highWaterMark = 16 } = {}) {
    super();

    this.readBuffer = [];
    this.writeBuffer = [];

    this.highWaterMark = highWaterMark;

    this.reading = false;
    this.writing = false;
    this.corked = 0;

    this.ended = false;
    this.finished = false;
    this.destroyed = false;
  }

  // -------------------------
  // WRITABLE
  // -------------------------

  write(chunk) {
    if (this.destroyed || this.ended) {
      throw new Error("Stream is not writable");
    }

    this.writeBuffer.push(Buffer.from(chunk));

    const canWrite = this.writeBuffer.length < this.highWaterMark;

    if (!this.corked) {
      this.flush();
    }

    return canWrite;
  }

  flush() {
    if (this.writing || this.corked || this.destroyed) {
      return;
    }

    this.writing = true;

    while (this.writeBuffer.length > 0) {
      const chunk = this.writeBuffer.shift();

      this.readBuffer.push(chunk);

      this.emit("data", chunk);

      this.emit("readable");
    }

    this.writing = false;

    this.emit("drain");

    if (this.ended) {
      this.finish();
    }
  }

  end(chunk) {
    if (chunk !== undefined) {
      this.write(chunk);
    }

    this.ended = true;

    if (!this.corked) {
      this.flush();
    }
  }

  finish() {
    if (this.finished) return;

    this.finished = true;
    this.emit("finish");
    this.emit("end");
  }

  // -------------------------
  // READABLE
  // -------------------------

  read() {
    if (this.readBuffer.length === 0) {
      return null;
    }

    return this.readBuffer.shift();
  }

  // -------------------------
  // CORK / UNCORK
  // -------------------------

  cork() {
    this.corked++;
  }

  uncork() {
    if (this.corked > 0) {
      this.corked--;
    }

    if (this.corked === 0) {
      this.flush();
    }
  }

  // -------------------------
  // DESTROY
  // -------------------------

  destroy(error) {
    this.destroyed = true;

    this.readBuffer = [];
    this.writeBuffer = [];

    if (error) {
      this.emit("error", error);
    }

    this.emit("close");
  }
}

module.exports = CustomDuplex;

const stream = new CustomDuplex({
  highWaterMark: 3
});

stream.on("data", chunk => {
  console.log("DATA:", chunk.toString());
});

stream.on("readable", () => {
  console.log("READABLE");
});

stream.on("drain", () => {
  console.log("DRAIN");
});

stream.on("finish", () => {
  console.log("FINISHED");
});

stream.on("close", () => {
  console.log("CLOSED");
});

// Cork writes
stream.cork();

stream.write("Hello");
stream.write(" ");
stream.write("World");

// Flush buffered writes
process.nextTick(stream.uncork(), stream);
//stream.uncork();

stream.end();
