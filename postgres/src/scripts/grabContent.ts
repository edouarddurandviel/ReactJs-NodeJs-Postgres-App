const grabContent = async () => {
  const { readFile, readdir, stat, appendFile, access } = require("node:fs/promises");
  const { constants } = require("node:fs");
  const path = require("node:path");

  try {
    const tmpRoot = path.resolve("tmp");
    const mdDocs: [] = await readdir(tmpRoot);
    const targetMdPath = path.join(tmpRoot, "merged.md");

    for (const mdDoc of mdDocs) {
      const doc = path.join(tmpRoot, mdDoc);
      const stats = await stat(doc);

      if (stats.isFile() && path.extname(mdDoc) === ".md") {
        const content = await readFile(doc, "utf8");
        await appendFile(targetMdPath, content);

        // check if target exists
        await access(targetMdPath, constants.F_OK);
      }
    }
  } catch (err) {
    // every errors
    console.log("Catch error:", err);
  }
};

grabContent();
