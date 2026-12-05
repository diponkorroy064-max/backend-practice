import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

interface ProcessImageOptions {
      buffer: Buffer;
      fileNameBase: string;
      width?: number;
      quality?: number;
      outputDir?: string;
}

export const processAndSaveImage = async ({
      buffer,
      fileNameBase,
      width = 800,
      quality = 80,
      outputDir = "uploads",
}: ProcessImageOptions): Promise<{ fileName: string; filePath: string }> => {
      const resolvedDir = path.resolve(process.cwd(), outputDir);
      await fs.mkdir(resolvedDir, { recursive: true });

      const fileName = `${fileNameBase}-${Date.now()}.webp`;
      const filePath = path.join(resolvedDir, fileName);

      await sharp(buffer)
            .resize({ width, withoutEnlargement: true })
            .webp({ quality })
            .toFile(filePath);

      return { fileName, filePath };
};
