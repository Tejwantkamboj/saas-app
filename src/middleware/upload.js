import multer from 'multer';
import multerS3 from 'multer-s3';
import { s3Client } from '../config/aws.js';
import { env } from '../config/env.js';

export const memoryUpload = multer({ storage: multer.memoryStorage() });

export const s3Upload = multer({
  storage: multerS3({
    s3: s3Client,
    bucket: env.aws.bucket || 'missing-bucket',
    metadata: (_req, file, cb) => cb(null, { fieldName: file.fieldname }),
    key: (_req, file, cb) => cb(null, `uploads/${Date.now()}-${file.originalname}`),
  }),
});

