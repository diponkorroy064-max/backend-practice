import multer from "multer";
import { AppError } from "../errors/AppError.js";

const storage = multer.memoryStorage();

const allowedMimeTypes = new Set([
      "image/jpeg",
      "image/png",
      "image/webp",
]);

export const uploadSingleImage = multer({
      storage,
      limits: {
            fileSize: 5 * 1024 * 1024, // 5 MB
      },
      fileFilter: (_req, file, cb) => {
            if (!allowedMimeTypes.has(file.mimetype)) {
                  cb(new AppError(400, "Only JPEG, PNG, and WebP images are allowed"));
                  return;
            }
            cb(null, true);
      },
}).single("image");
