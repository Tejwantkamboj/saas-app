import { DeleteObjectCommand, PutObjectCommand } from '@aws-sdk/client-s3';
import { s3Client } from '../../config/aws.js';
import { env } from '../../config/env.js';
import { getPublicFileUrl } from '../../utils/upload.js';

export const s3Service = {
  uploadBuffer: async ({ key, body, contentType }) => {
    await s3Client.send(new PutObjectCommand({ Bucket: env.aws.bucket, Key: key, Body: body, ContentType: contentType }));
    return getPublicFileUrl({ bucket: env.aws.bucket, key, region: env.aws.region });
  },
  deleteObject: async (key) => s3Client.send(new DeleteObjectCommand({ Bucket: env.aws.bucket, Key: key })),
};

