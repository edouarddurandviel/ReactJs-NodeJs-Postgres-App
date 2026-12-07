async function run() {
  const fs = require("node:fs");
  const { pipeline } = require("node:stream/promises");
  const zlib = require("node:zlib");

  try {
    // pipeline replaces the classical PUMP utlity introduced with "pipe"
    await pipeline(
      fs.createReadStream("The.Matrix.1080p.mkv"),
      zlib.createGzip(),
      fs.createWriteStream("The.Matrix.1080p.mkv.gz")
    );
    console.log("Pipeline succeeded");
  } catch (err) {
    console.error("Pipeline failed", err);
  }

  // writing is much slower reading => creating backpressure and a bottle neck
  // can lead to a process's available heap: "out of memory error"

  // experience _write() remplacé par true
  // every 4-6 millisecounds the 75 times per minutes and stays stable.
  // so the garbage collector has to erase 57 times less
  // quantity off data thought les memory consumed per each lap of 4-6 millisecounds.

  // interconnexion entre deuw flux Readable ===> (Duplex/Transform) ===> Writable

  // when write() is occupied it return false
  // if size is to big => return false (limit defined with hightWaterMark)

  // ._writev()
  ws.cork();
  ws.write("hello ");
  ws.write("world ");
  process.nextTick(doUncork, ws);
  ws.cork();
  ws.write("from ");
  ws.write("Matteo");
  process.nextTick(doUncork, ws);
  // As a global function.
  function doUncork(stream) {
    stream.uncork();
  }
}

run();
