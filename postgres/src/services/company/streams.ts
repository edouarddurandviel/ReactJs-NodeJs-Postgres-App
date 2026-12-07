import { Readable } from "node:stream";

class MyStream extends Readable {
  private count = 0;

  // overide Readable methos
  _read(size: number) {
    this.push(this.count);
    while (size) {
      this.count += this.count + 1;
      this.push(this.count);
    }
  }
}

const streamsEvents = () => {
  const stream = new MyStream({ highWaterMark: 1 });
  // creates a stream buffer
  // highWaterMark: 1 keep the buffer size small

  // readable event
  // called with read() => must not be null
  // read() emission of a new "readable" event, keeps control on the flow (nextTick.)
  stream.on("data", chunk => {
    while (stream.read() !== null) {
      console.log(chunk.toString());
    }
  });
  stream.on("end", () => {
    console.log("end event");
  });
};

streamsEvents();
