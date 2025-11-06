import {v2 as cloudinary} from "cloudinary";

cloudinary.config({
    secure: true,
    cloud_name:process.env.CLOUDINARY_CLOUD_NAME, 
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
})

const uploadBuffer = (fileBuffer) => {
    return new Promise((resolve, reject) => {
        cloudinary.uploader.upload_stream(
            {resource_type: "image", folder: "game store website"},
            (error, uploadResult) => {
                if (error) reject(error)
                resolve(uploadResult)
            }
        ).end(fileBuffer)
    })
}

const createUser = async () => {
    try {
        const promise= await uploadBuffer();
        console.log(promise);
    } catch (error) {
        console.log(error)
    }
}


export {cloudinary}