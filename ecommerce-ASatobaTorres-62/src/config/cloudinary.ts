import { v2 as cloudinary } from 'cloudinary';
import { config as configDotenv } from 'dotenv';

configDotenv({ path: '.development.env' });

export const CloudinaryConfig = {
  provide: 'Cloudinary',
  useFactory: () => {
    // Configuration
    cloudinary.config({
      cloud_name: process.env.CLOUD_NAME, // Click 'View API Keys' above to copy your cloud name
      api_key: process.env.API_KEY, // Click 'View API Keys' above to copy your API key
      api_secret: process.env.API_SECRET, // Click 'View API Keys' above to copy your API secret
    });
  },
};
