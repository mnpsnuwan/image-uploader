// src/app/services/storage.service.ts
import { Injectable } from '@angular/core';
import { uploadData, getUrl, remove } from 'aws-amplify/storage';


@Injectable({
  providedIn: 'root'
})
export class StorageService {

  // private S3_URI = "https://uploader245e869e7bda4aea9f2203772c0c29b3d614c-dev.s3.us-east-2.amazonaws.com/public/images/"

  // private imageCache = new Map<string, { url: string, timestamp: number }>();
  // private readonly CACHE_DURATION = 60 * 60 * 1000; // 60 minutes (URLs expire in 1 hour)

  async uploadFile(file: File, key: string): Promise<string> {
    try {

      const result = await uploadData({
        key: key,
        data: file,
        options: {
          contentType: file.type
        }
      }).result;

      const url = await getUrl({ key });
      return result.key;
    } catch (error) {
      console.error('Upload error:', error);
      throw error;
    }
  }

  async getImageUrl(key: string): Promise<string> {

    try {
      const url = await getUrl({ key });
      return url.url.toString();
    } catch (error) {
      console.error('Get URL error:', error);
      throw error;
    }
  }

  private urlCache = new Map<string, { url: string, timestamp: number }>();
  private cacheTimeout = 60 * 60 * 1000; // 60 minutes

  async getCachedImageUrl(key: string): Promise<string> {
    const cached = this.urlCache.get(key);
    const now = Date.now();

    if (cached && (now - cached.timestamp) < this.cacheTimeout) {
      return cached.url;
    }

    const url = await this.getImageUrl(key);
    if (url) {
      this.urlCache.set(key, { url, timestamp: now });
    }

    return url.toString();
  }

  async deleteFile(key: string): Promise<void> {
    try {
      await remove({ key });
    } catch (error) {
      console.error('Delete error:', error);
      throw error;
    }
  }

}
