import axios from "axios";
import React from "react";
import { useState } from "react";

export default function UploadImage() {
    const [images, setImages] = useState<File[]>([]);
    const [urls, setUrls] = useState<string[]>([]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files) {
            setImages(Array.from(e.target.files));
        }
    };

    const saveImages = async () => {
        const uploaders = images.map(async (image) => {
            const formData = new FormData();
            formData.append("file", image);
            formData.append("upload_preset", import.meta.env.VITE_PROJECT_NAME);
            formData.append("cloud_name", import.meta.env.VITE_CLOUD_NAME);

            const res = await axios.post(`https://api.cloudinary.com/v1_1/${import.meta.env.VITE_CLOUD_NAME}/image/upload`, formData);
            return res.data.url;
        });

        try {
            const uploadedUrls = await Promise.all(uploaders);
            setUrls(uploadedUrls);
        } catch (error) {
            console.error("Error uploading images:", error);
        }
    };

    return (
        <div>
            <h1>Tải ảnh lên Cloudinary</h1>
            <input type="file" multiple onChange={handleChange} />
            <button onClick={saveImages}>Lưu</button>

            <div style={{ display: "flex", gap: "10px", marginTop: "20px" }}>
                {urls.map((url, index) => (
                    <img key={index} src={url} alt={`uploaded-${index}`} width="150" />
                ))}
            </div>
        </div>
    );
}