

const read_write_stream = async () => {

    const { uppercaseTransformStream, writableStream, readableStream} = require("./stream");
    const { hightWaterMarkCalculation } = require("./tools");
    const { Readable } = require("node:stream");
    const { pipeline} = require("node:stream/promises");

    const controller = new AbortController();


    const HWmValue = hightWaterMarkCalculation({
        concurrentStreams: 1
    })

    // CustomsStream uft8 strings
    // const myStream = new CustomStringStream([{id: 1, item: "item"}]).setEncoding("utf-8");
    
    // Buffer
    // const ReadableStream = Readable.from([{id: 1, item: "item"}], {
    //     objectMode: true,
    //     highWaterMark: HWmValue
    // });

    // read and push state
    const readable = readableStream(HWmValue, controller.signal)
    readable.on("data", (chunk) => {
        console.info("data", "Input readable stream data:", chunk);
    })
    readable.on("read", (chunk) => {
        console.info("[read]", "Read:", chunk);
    })
    readable.on("error", (err) => {
        console.error("[error]", "Error:", err.message);
    })


    readable.push([{id: 1, item: "item"}])
    readable.push([{id: 2, item: "item"}])
    readable.push(null);


    // tranform
    const transform = uppercaseTransformStream({
        writableHighWaterMark: HWmValue,
        readableHighWaterMark: HWmValue
    });
    transform.on("data", (chunk) => {
        console.info("[data]", "Transformed output:", chunk);
    })
    transform.on("end", () => {
        console.info("[end]", "End of stream")
    })
    transform.on("error", console.error);


    // write
    const writable = writableStream(HWmValue, {signal: controller.signal});
    writable.on("data", (chunk) => {
        console.info("[data]", "Write output done:", chunk);
    })


    // process
    try{

        await pipeline(readable, transform, writable, { signal: controller.signal })
        
    }catch(err){
        if (err.name === "AbortError") {
            console.log("[catch err]", err.name, "Pipeline aborted");
        } else {
            console.error("Pipeline error:", err);
        }
    }
}

read_write_stream()