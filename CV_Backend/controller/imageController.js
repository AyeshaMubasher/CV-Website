import { json } from "sequelize";
import { ImagesModel } from "../postgres/postgres";

export const getAllImages = async (req, res) => {
    try{
        const images = await ImagesModel.findAll();

        if(images.length == 0){
            return res.status(200).json({"error":"No images found!"});
        }

        return res.status(200).json(images);
    }
    catch(error){
        console.log(error);
        res.status(500).json({"error":"Internal server error!"});
    }
}

export const addImage = async (req, res) => {
    console.log(req.body);

    let { project_id, imageUrl, isThumbnail, position} = req.body;

    const data = {
        project_id, imageUrl, isThumbnail, position
    }

    try{
        await ImagesModel.create(data);
        return res.status(200).json({ message: "image added sucessfully"});
    }
    catch(error) {
        console.log(error);
        return res.status(500).json({"error": "Internal server error"});
    }
}