const readStream = () => {
  const { hightWaterMarkCalculation } = require("../read_write_stream/tools");

  const wm = hightWaterMarkCalculation(1);

  console.log("Water mark:", wm);
};

readStream();
