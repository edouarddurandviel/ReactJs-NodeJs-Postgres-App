const lineReadStream = async () => {
  const lines = readline.createInterface({
    input: fs.createReadStream(file),
    crlfDelay: Infinity
  });

  return Readable.from(lines);
};

// line by line
async function main() {
  try {
    const readable = await lineReadStream("./users.text");

    for await (const line of readable) {
      // some job ...

      // Process each line
      await new Promise(resolve => setTimeout(resolve, 100));
    }
  } catch (err) {
    console.log("Error:", err);
  }
}
