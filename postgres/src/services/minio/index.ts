import fs from "node:fs";
import minioService from "@src/_lib/minio";

export const bucketExists = async (bucket: string) => {
  const init = await minioService.inst();
  const exists = await init.bucketExists(bucket);
  if (exists) {
    return `MiniIO ${bucket} exsists !`;
  } else {
    await init.makeBucket(bucket, "us-east-1");
    return `Make bucket ${bucket} created in "us-east-1".`;
  }
};

export const fPutObject = async (
  bucket: string,
  destinationObject: string,
  sourceFile: string,
  XAmz: string
) => {
  const metaData = { "Content-Type": "text/plain", "X-Amz-Meta-Testing": XAmz, example: 5678 };

  const init = await minioService.inst();
  const uploadedInfo = await init.fPutObject(bucket, destinationObject, sourceFile, metaData);

  if (!uploadedInfo) throw "Write process could not succeed";

  return uploadedInfo;
};

export const getObject = async (bucketName: string, objectName: string) => {
  const init = await minioService.inst();
  const result = await init.getObject(bucketName, objectName);

  if (!result) throw "Get could not find object";

  return result;
};

export const statObject = async (bucketName: string, objectName: string) => {
  const init = await minioService.inst();
  const itemStat = await init.statObject(bucketName, objectName);

  if (!itemStat) throw "Stat could not find object";

  return itemStat;
};

export const putObject = async (
  bucketName: string,
  fileName: string,
  downloadFilePath: string,
  fileSize: number
) => {
  const fileStream = fs.createReadStream(downloadFilePath, { highWaterMark: 1024 * 1024 });
  const metaData = { "Content-Type": "image/jpg" };

  const init = await minioService.inst();
  const uploadedInfo = await init.putObject(bucketName, fileName, fileStream, fileSize, metaData);

  if (!uploadedInfo) throw "Put could not upload object";

  return uploadedInfo;
};

export const putObjectRetentionCompliance = async (
  bucketName: string,
  objectName: string,
  versionID: string,
  numberOfDays: number
) => {
  // bucket objectlocking true
  // governanceBypass: true when governance, compliance is more restrictive
  const versionId = versionID;

  const mode: "COMPLIANCE" | "GOVERNANCE" = "COMPLIANCE";
  if (!["COMPLIANCE", "GOVERNANCE"].includes(mode)) {
    throw new Error("Invalid retention mode");
  }

  const retainUntilDate = (numberOfDays: number): string => {
    const expirationDate = new Date();
    expirationDate.setDate(expirationDate.getDate() + numberOfDays);
    expirationDate.setUTCHours(0, 0, 0, 0); //Should be start of the day.(midnight)

    return expirationDate.toISOString();
  };

  // start
  const init = await minioService.inst();
  await init.putObjectRetention(bucketName, objectName, {
    mode: mode,
    retainUntilDate: retainUntilDate(numberOfDays),
    versionId: versionId
  });

  // verification
  const retentionInfo = await init.getObjectRetention(bucketName, objectName, {
    versionId: versionId
  });

  return retentionInfo;
};

export const copyObject = async (source: any, dest: any) => {
  const init = await minioService.inst();
  const copyResult = await init.copyObject(source, dest);

  return copyResult;
};

export const removeObject = async (bucketName: string, objectName: string) => {
  const init = await minioService.inst();
  const result = (await init.removeObject(bucketName, objectName)) as unknown as boolean;

  if (result) throw "Remove could not delete object";

  return result;
};
