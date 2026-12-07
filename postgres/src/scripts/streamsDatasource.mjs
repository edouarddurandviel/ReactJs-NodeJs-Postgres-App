import { Readable, Writable, Transform, pipeline } from "node:stream";
import { once } from "node:events";
import fs from "node:fs";

const streamsEvents = async () => {
  class PostgresReadable extends Readable {
    constructor(db, options = {}) {
      super({
        objectMode: true,
        highWaterMark: 16,
        signal: AbortSignal.timeout(5000),
        ...options
      });
      this.db = db;
      this.cursor = db.cursor();
    }

    async _read() {
      try {
        const row = await this.cursor.next();

        if (row === null) {
          this.push(null);
          return;
        }

        this.push(row);
      } catch (err) {
        this.destroy(err);
      }
    }
    async _destroy(err, cb) {
      await this.cursor
        .clean()
        .then(() => cb(err))
        .catch(cb);
    }
  }

  class JsonReadable extends Readable {
    constructor(items) {
      super();
      this.items = items;
    }
  }

  const stream = new PostgresReadable({ highWaterMark: 1000 });
  // creates a stream buffer
  // highWaterMark: 1 keep the buffer size small

  // readable event
  // called with read() => must not be null
  // read() emission of a new "readable" event, keeps control on the flow (nextTick.)
  stream.on("readable", () => {
    console.count(">> readable event");
    let item;
    while ((item = stream.read()) !== null) {
      console.log(item.toString());
    }
  });
  stream.on("end", () => {
    console.log("end event");
  });

  class MyWritableStream extends Writable {
    constructor() {
      super({ highWaterMark: 1000 }); // 10 bytes
    }
    _write(data, encode, cb) {
      process.stdout.write(data.toString().toUpperCase() + "\n", cb);
    }
  }

  // fill stream
  const writableStream = new MyWritableStream();
  for (let i = 0; i < 10; i++) {
    const waitDrain = !writableStream.write("hello");
    if (waitDrain) {
      console.log(">> wait drain");
      await once(writableStream, "drain");
    }
  }
  writableStream.end("world");

  // transform stream
  let errorCount = 0;
  const upper = new Transform({
    transform(data, enc, cb) {
      if (errorCount === 10) {
        return cb(new Error("BOOM!"));
      }
      errorCount++;
      this.push(data.toString().toUpperCase());
      cb();
    }
  });

  // chained pipes
  const readStream = fs.createReadStream(import.meta.filename, { highWaterMark: 1000 });
  const writeStream = process.stdout;
  readStream.pipe(upper).pipe(writeStream);

  readStream.on("close", () => {
    console.log("Readable stream closed");
  });

  upper.on("close", () => {
    console.log("Transform stream closed");
  });

  upper.on("error", err => {
    console.error("\nError in transform stream:", err.message);
  });

  writeStream.on("close", () => {
    console.log("Writable stream closed");
  });

  // using pipeline
  pipeline(readStream, upper, writeStream, err => {
    if (err) {
      return console.error("Pipeline error:", err.message);
    }
    console.log("Pipeline succeeded");
  });

  // same but much more shorter
  try {
    await pipeline(
      fs.createReadStream(import.meta.filename),
      async function* (source) {
        for await (let chunk of source) {
          yield chunk.toString().toUpperCase();
        }
      },
      process.stdout
    );
  } catch (err) {
    console.error(err);
  }
};

await streamsEvents();
