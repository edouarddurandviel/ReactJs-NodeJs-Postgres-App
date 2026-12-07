const write_stream = async () => {
  const { Writable } = require("node:stream");
  const { once } = require("node:events");

  const writeObjects = async (writable, objects) => {
    for (const object of objects) {
      const u = writable.write(object);
      if (!u) {
        // return false when backpressure
        console.log("Backpressure detected because write:", u);

        await once(writable, "drain");
      }
    }

    writable.end();
  };

  const writable = new Writable({
    objectMode: true,
    highWaterMark: 3, // 5 no backpressure

    write(data, enc, callback) {
      setTimeout(() => {
        console.log("Processed:", data);
        callback();
      }, 200);
    }
  });

  await writeObjects(writable, [
    { id: 1, item: "Item" },
    { id: 1, item: "Item" },
    { id: 1, item: "Item" },
    { id: 1, item: "Item" }
  ]);

  writable.on("drain", () => {
    console.log("Buffer drained");
  });

  writable.on("finish", () => {
    console.log("All writes completed");
  });

  writable.on("close", () => {
    console.log("Stream closed");
  });

  writable.on("error", err => {
    console.error("Stream error:", err);
  });
};

write_stream();
