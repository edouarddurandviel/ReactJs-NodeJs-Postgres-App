import fs from "node:fs";
import { resizeImage } from "@src/_utils/sharp";
import { getFileDetailedStats } from "@src/services/files";

export const saveImageResizedFile = async (
  file: Express.Multer.File,
  width: number,
  height: number
) => {
  const outputFileName = "300x200-".concat(file.filename);

  if (!fs.existsSync(file.destination)) {
    fs.mkdirSync(file.destination);
  }

  // if (outputFileName) {
  //   fs.rmSync(path.join(targetFolder, outputFileName));
  // }

  const resizedImage = await resizeImage(
    file.path,
    width,
    height,
    file.destination,
    outputFileName
  );

  return resizedImage;
};

export const deleteSessionFile = (file: any) => {
  if (file && fs.existsSync(file.path)) {
    fs.rmSync(file.destination, { recursive: true });
  }
};

export const getImageInformation = async (filePath: string) => {
  const stats = await getFileDetailedStats(filePath);
  return stats;
};
