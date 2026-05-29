export const getPublicFileUrl = ({ bucket, key, region }) =>
  `https://${bucket}.s3.${region}.amazonaws.com/${key}`;

