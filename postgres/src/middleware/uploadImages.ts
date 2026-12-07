import fs from "node:fs";
import multer from "multer";

const timestamp = Date.now();
const storage = multer.diskStorage({
  destination: (req, file, cb) => {

    fs.mkdirSync(`uploads/${timestamp}`);
    
    cb(null, `uploads/${timestamp}`);
  },

  filename: (req, file, cb) => {
    const uniqueSuffix = timestamp + "-" + Math.round(Math.random() * 1e9);

    cb(null, file.fieldname + "-" + uniqueSuffix + ".jpg");
  }
});

const fileFilter = (req: any, file: any, cb: any) => {
  const allowed = ["image/jpeg", "image/png", "image/webp"];

  if (allowed.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error("Only images are allowed"));
  }
};

export const upload = multer({
  storage,
  limits: {
    fileSize: 25 * 1024 * 1024
  },
  fileFilter
});
