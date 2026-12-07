import sharp from "sharp";
import path from "node:path";

export const resizeImage = async (
  filePath: string,
  width: number,
  height: number,
  targetFolder: string,
  outputFileName: string
) => {
  const image = await sharp(filePath);
  const resized = await image.resize(width, height);
  const info = await resized.toFile(path.join(targetFolder, outputFileName));

  return {
    outputFileName,
    info
  };
};
