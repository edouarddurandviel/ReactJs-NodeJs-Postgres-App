import fs from "node:fs";
import { resizeImage } from "@src/_utils/sharp";
import { getFileDetailedStats } from "@src/services/files";

export const saveImageResizedFile = async (
  file: Express.Multer.File,
  width: number,
  height: number,
) => {
  const fileName = file.filename.split(".")[0];
  const extName = `-${width}x${height}.jpeg`;
  const outputFileName = fileName.concat(extName);
  const targetFolder = `uploads/${width}x${height}`;

  if (!fs.existsSync(targetFolder)) {
    fs.mkdirSync(targetFolder);
  }

  if (file.filename) {
    fs.rmSync(`uploads/${file.filename}`);
  }

  const resizedImage = await resizeImage(file.path, width, height, targetFolder, outputFileName);

  return resizedImage;
};

export const deleteFileSession = (file: any) => {
  if (file && fs.existsSync(file.path)) {
    fs.rmSync(file.path);
  }
};

export const getImageInformation = async (filePath: string) => {
  const stats = await getFileDetailedStats(filePath);
  return stats;
};
