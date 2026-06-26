import express from "express";
import multer from "multer";
import { v4 as uuidv4 } from "uuid";
import path from "path";
import fs from "fs";
import axios from "axios";
import { AppError } from "../middlewares/error.middleware";
import { UPLOADS_DIR, CONVERTED_DIR } from "../config/directories";
import { env } from "../config/env";
import { ConverterService } from "../services/converter.service";

const router = express.Router();

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, UPLOADS_DIR);
  },
  filename: (req, file, cb) => {
    const uniqueId = uuidv4();
    const ext = path.extname(file.originalname);
    cb(null, `${uniqueId}${ext}`);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: env.MAX_UPLOAD_SIZE },
});

router.post("/upload", upload.single("file"), (req, res, next) => {
  if (!req.file) {
    return next(new AppError("No file uploaded", 400));
  }

  res.json({
    success: true,
    message: "File uploaded successfully",
    data: {
      id: path.basename(req.file.filename, path.extname(req.file.filename)),
      filename: req.file.filename,
      originalName: req.file.originalname,
      size: req.file.size,
      mimetype: req.file.mimetype,
    },
    error: null,
  });
});

router.post("/upload-url", async (req, res, next) => {
  try {
    const { url } = req.body;
    if (!url) {
      return next(new AppError("URL is required", 400));
    }

    let validUrl = url;
    if (!/^https?:\/\//i.test(validUrl)) {
      validUrl = `http://${validUrl}`;
    }

    let parsedUrl;
    try {
      parsedUrl = new URL(validUrl);
    } catch (e) {
      return next(new AppError("Invalid URL provided", 400));
    }

    const response = await axios({
      method: "GET",
      url: validUrl,
      responseType: "stream",
      headers: {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36",
        "Accept": "*/*",
      },
      timeout: 15000,
      maxRedirects: 5,
    });

    // Try to guess extension from URL or content-type
    const contentTypeStr = response.headers["content-type"];
    const contentType = (
      typeof contentTypeStr === "string"
        ? contentTypeStr
        : Array.isArray(contentTypeStr)
          ? contentTypeStr[0]
          : ""
    )?.split(";")[0];
    let ext = path.extname(parsedUrl.pathname);
    if (!ext && contentType) {
      const mimeToExt: Record<string, string> = {
        "image/jpeg": ".jpg",
        "image/png": ".png",
        "image/webp": ".webp",
        "video/mp4": ".mp4",
        "video/quicktime": ".mov",
        "video/x-msvideo": ".avi",
        "video/webm": ".webm",
        "video/x-matroska": ".mkv",
        "audio/mpeg": ".mp3",
        "audio/wav": ".wav",
        "audio/ogg": ".ogg",
        "audio/aac": ".aac",
        "audio/flac": ".flac",
      };
      ext = mimeToExt[contentType] || "";
    }

    if (!ext) ext = ".tmp"; // fallback

    const uniqueId = uuidv4();
    const filename = `${uniqueId}${ext}`;
    const filePath = path.join(UPLOADS_DIR, filename);

    const writer = fs.createWriteStream(filePath);
    response.data.pipe(writer);

    await new Promise((resolve, reject) => {
      writer.on("finish", () => resolve(true));
      writer.on("error", reject);
    });

    const stats = fs.statSync(filePath);

    // Limit file size manually
    if (stats.size > env.MAX_UPLOAD_SIZE) {
      fs.unlinkSync(filePath);
      return next(new AppError("File size exceeds the limit", 400));
    }

    const originalName =
      path.basename(parsedUrl.pathname) || `downloaded_file${ext}`;

    res.json({
      success: true,
      message: "File downloaded successfully",
      data: {
        id: uniqueId,
        filename,
        originalName,
        size: stats.size,
        mimetype: contentType || "application/octet-stream",
      },
      error: null,
    });
  } catch (err: any) {
    console.error("URL upload error:", err.message || err);
    let errorMsg = `Failed to fetch file from URL: ${err.message}`;
    if (err.response && err.response.status === 403) {
      errorMsg = "The website blocked the download (403 Forbidden). Try a different link or upload the file manually.";
    } else if (err.response && err.response.status === 404) {
      errorMsg = "The requested file was not found (404). Please check the link.";
    }
    next(new AppError(errorMsg, 400));
  }
});

router.post("/convert", async (req, res, next) => {
  try {
    const { id, ext, targetFormat } = req.body;
    if (!id || !ext || !targetFormat) {
      return next(
        new AppError("Missing required fields: id, ext, targetFormat", 400),
      );
    }

    const inputPath = path.join(UPLOADS_DIR, `${id}.${ext}`);
    if (!fs.existsSync(inputPath)) {
      return next(new AppError("Original file not found or expired", 404));
    }

    const outputId = uuidv4();
    const outputPath = path.join(CONVERTED_DIR, `${outputId}.${targetFormat}`);

    await ConverterService.convert(inputPath, outputPath, targetFormat);

    res.json({
      success: true,
      message: "File converted successfully",
      data: {
        convertedId: outputId,
        format: targetFormat,
      },
      error: null,
    });
  } catch (err: any) {
    next(new AppError(`Conversion failed: ${err.message}`, 500));
  }
});

router.get("/download/:id", (req, res, next) => {
  const { id } = req.params;
  const { format } = req.query;

  if (!format) {
    return next(new AppError("Target format is required", 400));
  }

  const filePath = path.join(CONVERTED_DIR, `${id}.${format}`);
  if (!fs.existsSync(filePath)) {
    return next(new AppError("File not found", 404));
  }

  res.download(filePath, `converted_${id}.${format}`, (err) => {
    if (err) {
      console.error("Download error:", err);
    }
  });
});

export default router;
