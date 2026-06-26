import sharp from 'sharp';
import ffmpeg from 'fluent-ffmpeg';
import ffmpegStatic from 'ffmpeg-static';
import path from 'path';

// @ts-ignore - type definitions for ffmpeg-static might not match exactly but this works
ffmpeg.setFfmpegPath(ffmpegStatic as string);

export class ConverterService {
  static async convert(inputPath: string, outputPath: string, targetFormat: string): Promise<void> {
    const inputExt = path.extname(inputPath).toLowerCase().replace('.', '');
    
    // IMAGE CONVERSION
    const imageFormats = ['jpg', 'jpeg', 'png', 'webp'];
    if (imageFormats.includes(inputExt) && imageFormats.includes(targetFormat)) {
      return this.convertImage(inputPath, outputPath, targetFormat);
    }

    // AUDIO/VIDEO CONVERSION
    const mediaFormats = ['mp4', 'mov', 'avi', 'webm', 'mkv', 'mp3', 'wav', 'ogg', 'aac', 'flac'];
    if (mediaFormats.includes(inputExt) && mediaFormats.includes(targetFormat)) {
      return this.convertMedia(inputPath, outputPath, targetFormat);
    }
    
    // Cross-domain conversions (e.g., video to audio)
    const audioFormats = ['mp3', 'wav', 'ogg', 'aac', 'flac'];
    if (['mp4', 'mov', 'avi', 'webm', 'mkv'].includes(inputExt) && audioFormats.includes(targetFormat)) {
       return this.convertMedia(inputPath, outputPath, targetFormat);
    }

    throw new Error(`Unsupported conversion: ${inputExt} to ${targetFormat}`);
  }

  private static async convertImage(inputPath: string, outputPath: string, targetFormat: string): Promise<void> {
    const image = sharp(inputPath);
    
    switch (targetFormat) {
      case 'jpg':
      case 'jpeg':
        await image.jpeg({ quality: 90 }).toFile(outputPath);
        break;
      case 'png':
        await image.png({ quality: 90 }).toFile(outputPath);
        break;
      case 'webp':
        await image.webp({ quality: 90 }).toFile(outputPath);
        break;
      default:
        throw new Error(`Unsupported image format: ${targetFormat}`);
    }
  }

  private static convertMedia(inputPath: string, outputPath: string, targetFormat: string): Promise<void> {
    return new Promise((resolve, reject) => {
      ffmpeg(inputPath)
        .toFormat(targetFormat)
        .on('end', () => resolve())
        .on('error', (err) => reject(new Error(`FFmpeg error: ${err.message}`)))
        .save(outputPath);
    });
  }
}
