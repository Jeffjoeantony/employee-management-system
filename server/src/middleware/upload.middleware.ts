import multer from "multer";
import path from "path";
import fs from "fs";
import crypto from "crypto";

const uploadPath = "uploads";

if(!fs.existsSync(uploadPath)){
    fs.mkdirSync(uploadPath)
}

const storage = multer.diskStorage({
  destination: (
    req,
    file,
    cb
  ) => {
    cb(null, uploadPath);
  },

  filename: (
    req,
    file,
    cb
  ) => {

    const uniqueName =
      crypto.randomUUID() +
      path.extname(file.originalname);

    cb(null, uniqueName);
  }
});

// Validate image type
const fileFilter = (
  req: any,
  file: Express.Multer.File,
  cb: multer.FileFilterCallback
) => {

  const allowedTypes = [
    "image/jpeg",
    "image/png",
    "image/jpg",
    "image/webp"
  ];

  if (
    allowedTypes.includes(file.mimetype)
  ) {
    cb(null, true);
  } else {
    cb(
      new Error(
        "Only image files allowed"
      )
    );
  }
};

// Validate file size

export const upload = multer({
  storage,
  fileFilter,

  limits: {
    fileSize: 5 * 1024 * 1024
  }
});