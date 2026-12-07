const ExcelJS = require("exceljs");
const fs = require("node:fs");
const { Transform } = require("node:stream");
const { pipeline } = require("node:stream/promises");

function escapeCSV(value) {
  if (value == null) return "";

  const text = String(value);

  return /[",\r\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
}

function rowToCSV(row) {
  return row.values.slice(1).map(escapeCSV).join(",") + "\r\n";
}

// 1. Create Transform
const converter = new Transform({
  writableObjectMode: true,
  readableObjectMode: false,

  writableHighWaterMark: 16,
  readableHighWaterMark: 256 * 1024,

  transform(row, encoding, callback) {
    try {
      callback(null, rowToCSV(row));
    } catch (error) {
      callback(error);
    }
  }
});

// 2. Create output
const output = fs.createWriteStream("output.csv", {
  highWaterMark: 256 * 1024
});

// 3. Start pipeline
async function convert() {
  const finished = pipeline(converter, output);

  try {
    const workbook = new ExcelJS.stream.xlsx.WorkbookReader("large.xlsx", {
      worksheets: "emit",
      sharedStrings: "cache",
      hyperlinks: "ignore",
      styles: "ignore"
    });

    for await (const worksheet of workbook) {
      for await (const rows of worksheet) {
        for (const row of rows) {
          // Send row into Transform
          if (!converter.write(row)) {
            await new Promise(resolve => converter.once("drain", resolve));
          }
        }
      }
    }

    // Signal no more rows
    converter.end();

    await finished;

    console.log("Conversion complete");
  } catch (error) {
    converter.destroy(error);

    await finished.catch(() => {});

    throw error;
  }
}

convert().catch(console.error);
