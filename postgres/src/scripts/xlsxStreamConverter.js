const ExcelJS = require("exceljs");
const fs = require("node:fs");
const { once } = require("node:events");

function escapeCSV(value) {
  if (value === null || value === undefined) {
    return "";
  }

  if (value instanceof Date) {
    value = value.toISOString();
  } else if (typeof value === "object") {
    if (value.richText) {
      value = value.richText.map(x => x.text).join("");
    } else if (value.text !== undefined) {
      value = value.text;
    } else if (value.result !== undefined) {
      value = value.result;
    } else {
      value = JSON.stringify(value);
    }
  }

  const text = String(value);

  if (/[",\r\n]/.test(text)) {
    return `"${text.replace(/"/g, '""')}"`;
  }

  return text;
}

function rowToCSV(row) {
  return row.values.slice(1).map(escapeCSV).join(",") + "\r\n";
}

async function convertXLSX(input, outputDir) {
  fs.mkdirSync(outputDir, { recursive: true });

  const reader = new ExcelJS.stream.xlsx.WorkbookReader(input, {
    worksheets: "emit",
    sharedStrings: "cache",
    hyperlinks: "ignore",
    styles: "ignore",
    entries: "ignore"
  });

  for await (const worksheet of reader) {
    const filename = `${outputDir}/sheet-${worksheet.id}.csv`;

    // hightWaterMark calculation
    //   XLSX input 256 KB
    //   Transform buffer 16 objects
    //   CSV output 256 KB

    const output = fs.createWriteStream(filename, { highWaterMark: 256 * 1024 });

    try {
      for await (const rows of worksheet) {
        for (const row of rows) {
          const csv = rowToCSV(row);

          if (!output.write(csv)) {
            await once(output, "drain");
          }
        }
      }

      output.end();
      await once(output, "finish");

      console.log("Converted:", filename);
    } catch (error) {
      output.destroy(error);
      throw error;
    }
  }
}

convertXLSX("./large.xlsx", "./csv-output")
  .then(() => console.log("Conversion complete"))
  .catch(console.error);

//  simplified stream
//  hightWaterMark calculation
//   XLSX input 256 KB
//   Transform buffer 16 objects
//   CSV output 256 KB

// highWaterMark	Test
// 16 K - Baseline
// 64 KB - Small buffer
// 256 KB - Recommended starting point
// 512 KB - Larger buffer
// 1 MB	- Large buffer

const fs = require("node:fs");
const { Transform } = require("node:stream");

const input = fs.createReadStream("large.xlsx", {
  highWaterMark: 256 * 1024
});

const converter = new Transform({
  writableObjectMode: true,
  readableObjectMode: false,
  writableHighWaterMark: 16,
  readableHighWaterMark: 256 * 1024,
  transform(row, encoding, callback) {
    try {
      const csv = rowToCSV(row);
      callback(null, csv);
    } catch (error) {
      callback(error);
    }
  }
});

const output = fs.createWriteStream("output.csv", {
  highWaterMark: 256 * 1024
});

// watermark calculation
// - 256 = buffer size in KB.
// - 1024 = converts KB into bytes.
// - 2048 = average row size in bytes (2 KB).
// - 128 = approximate number of rows.

// 256 KB = 262144 bytes
// 262144/2048 = 128 rows

function calculateHighWaterMark({
  availableMemoryMB,
  concurrentStreams = 1,
  memoryBudgetPercent = 5,
  minKB = 16,
  maxKB = 1024
}) {
  const budgetBytes = availableMemoryMB * 1024 * 1024 * (memoryBudgetPercent / 100);

  const perStreamBytes = budgetBytes / concurrentStreams;

  return Math.max(minKB * 1024, Math.min(maxKB * 1024, perStreamBytes));
}

const highWaterMark = calculateHighWaterMark({
  availableMemoryMB: 2048,
  concurrentStreams: 4
});

console.log(highWaterMark);
