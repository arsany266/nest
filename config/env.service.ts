const mongoUrl = process.env.MONGO_URI as string;
const mood = process.env.MOOD as string;
const port = process.env.PORT as string;
const salt = process.env.SALT as string;
const jwtKey = process.env.JWT_KEY as string;
const jwtAdminSignature = process.env.JWT_ADMIN_SIGNATURE as string;
const jwtUserSignature = process.env.JWT_USER_SIGNATURE as string;
const refreshAdminSignature = process.env.JWT_REFRESH_ADMIN_SIGNATURE as string;
const refreshUserSignature = process.env.REFRESH_USER_SIGNATURE as string;
const baseUrl = process.env.BASE_URL as string;
const redis_uri = process.env.REDIS_URI as string;
const app_pass = process.env.SMTP_PASS as string;
const app_email = process.env.SMTP_USER as string;
const bucket_name = process.env.AWS_BUCKET_NAME as string;
const aws_region = process.env.AWS_REGION as string;
const aws_access_key = process.env.AWS_ACCESS_KEY_ID as string;
const aws_secret_key = process.env.AWS_SECRET_KEY as string;
const aws_expiration_time = process.env.AWS_EXPIRATION_TIME as string;

export const env = {
  port,
  mongoUrl,
  mood,
  salt,
  jwtKey,
  jwtAdminSignature,
  jwtUserSignature,
  refreshAdminSignature,
  refreshUserSignature,
  baseUrl,
  redis_uri,
  app_pass,
  app_email,
  bucket_name,
  aws_region,
  aws_access_key,
  aws_secret_key,
  aws_expiration_time,
};
