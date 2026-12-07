const { Readable } = require("node:stream");

const paginationStream = async () => {
  let page = 1;
  let finished = false;

  return new Readable({
    objectMode: true,

    async read() {
      if (finished) return;

      try {
        const results = await getPages(page++);

        if (!results.length) {
          finished = true;
          this.push(null);
          return;
        }

        for (const item of results) {
          if (!this.push(item)) return;
        }
      } catch (error) {
        this.destroy(error);
      }
    }
  });
};

paginationStream();
