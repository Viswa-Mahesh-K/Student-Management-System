import {v2 as cloudinary} from "cloudinary";
import dotenv from "dotenv";

dotenv.config(); //to access the environment variables from .env file

cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,//to store the cloud name in the environment variable
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET
});

export default cloudinary;