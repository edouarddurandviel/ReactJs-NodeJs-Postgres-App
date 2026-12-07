const read_write_stream = async () => {
  const { uppercaseTransformStream, writableStream, readableStream } = require("./stream");
  const { hightWaterMarkCalculation } = require("./tools");
  const { Readable } = require("node:stream");
  const { pipeline } = require("node:stream/promises");

  const controller = new AbortController();

  const HWmValue = hightWaterMarkCalculation({
    concurrentStreams: 1
  });

  // CustomsStream uft8 strings
  // const myStream = new CustomStringStream([{id: 1, item: "item"}]).setEncoding("utf-8");

  // Buffer
  // const ReadableStream = Readable.from([{id: 1, item: "item"}], {
  //     objectMode: true,
  //     highWaterMark: HWmValue
  // });

  // read and push state
  const readable = readableStream(1, controller.signal, true);
  readable.on("data", chunk => {
    console.info("[data]", "Input readable stream data:", chunk);
  });
  readable.on("read", chunk => {
    console.info("[read]", "Read:", chunk);
  });
  readable.on("error", err => {
    console.error("[error]", "Error:", err.message);
  });

  // example: records from db. push chuncks for export
  readable.push([{ id: 1, item: "item" }]);
  readable.push([{ id: 2, item: "item" }]);
  readable.push(null);

  // tranform
  const transform = uppercaseTransformStream({
    writableHighWaterMark: 1,
    readableHighWaterMark: 1,
    objectMode: true
  });
  transform.on("data", chunk => {
    console.info("[data]", "Transformed output:", chunk);
  });
  transform.on("end", () => {
    console.info("[end]", "End of stream");
  });
  transform.on("error", console.error);

  // write
  const writable = writableStream(1, { signal: controller.signal }, true);
  writable.on("data", chunk => {
    console.info("[data]", "Write output done:", chunk);
  });

  // process
  try {
    await pipeline(readable, transform, writable, { signal: controller.signal });
  } catch (err) {
    if (err.name === "AbortError") {
      console.log("[catch err]", err.name, "Pipeline aborted");
    } else {
      console.error("Pipeline error:", err);
    }
  }
};

read_write_stream();
