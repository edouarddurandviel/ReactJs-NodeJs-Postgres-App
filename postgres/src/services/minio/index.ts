
import fs from "node:fs";
import minio from "@src/_lib/minio";

const minioClient = minio.instance();

export const bucketExists = async (bucket: string) => {
  const exists = await minioClient.bucketExists(bucket);
  if (exists) {
    return `MiniIO ${bucket} exsists !`;
  } else {
    await minioClient.makeBucket(bucket, "us-east-1");
    return `MiniIO Bucket ${bucket} created in "us-east-1".`;
  }
};

export const fPutObject = async (
  bucket: string,
  destinationObject: string,
  sourceFile: string,
  XAmz: string
) => {
  const metaData = {
    "Content-Type": "text/plain",
    "X-Amz-Meta-Testing": XAmz,
    example: 5678
  };

  const uploadedInfo = await minioClient.fPutObject(
    bucket,
    destinationObject,
    sourceFile,
    metaData
  );

  if (!uploadedInfo) throw "Write process could not succeed";

  return uploadedInfo;
};

export const getObject = async (bucketName: string, objectName: string) => {
 const result = await minioClient.getObject(bucketName, objectName);

 console.log(result)


  if (!result) throw "Could not find Object";

  return result;
  
};

export const statObject = async (bucketName: string, objectName: string) => {
  const itemStat = await minioClient.statObject(bucketName, objectName);

  if (!itemStat) throw "Could not find Object";

  return itemStat;
};

export const putObject = async (bucketName: string, file: Express.Multer.File) => {
  const fileStream = fs.createReadStream(file.path, { highWaterMark: 1024 * 1024 });
  const metaData = { "Content-Type": "image/jpg" };

  const uploadedInfo = await minioClient.putObject(
    bucketName,
    file.filename,
    fileStream,
    file.size,
    metaData
  );

  if (!uploadedInfo) throw "Could not upload Object";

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

  await minioClient.putObjectRetention(bucketName, objectName, {
    mode: mode,
    retainUntilDate: retainUntilDate(numberOfDays),
    versionId: versionId
  });

  // verification
  const retentionInfo = await minioClient.getObjectRetention(bucketName, objectName, {
    versionId: versionId
  });

  return retentionInfo;
};

export const copyObject = async (source: any, dest: any) => {

  const copyResult = await minioClient.copyObject(source, dest);

  return copyResult;
};

export const removeObject = async (bucketName: string, objectName: string) => {
  const result = (await minioClient.removeObject(bucketName, objectName)) as unknown as boolean;

  if (result) throw "Could not remove Object";

  return result;
};
