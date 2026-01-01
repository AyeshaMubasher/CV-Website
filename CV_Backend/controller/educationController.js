import { EducationModel } from "../postgres/postgres";

export const getAllEducation = async (req, res) => {
    try{
        const educations = await EducationModel.findAll();

        if(educations.length == 0){
            return res.status(200).json({"error":"No education record is found!"})
        }

        return res.status(200).json(educations);
    }
    catch(error){
        console.log(error);
        return res.status(500).json({"error":"Internal server error!"})
    }
}

export const addEducation = async (req, res) => {
    console.log(req.body);

    let { dregreeName, institute, startDate, endDate, position, status } = req.body;

    const data = {
        dregreeName, institute, startDate, endDate, position, status
    }

    try{ 
        await EducationModel.create(data);
        return res.status(200).json({ message: "education record added sucessfully"});
    }
    catch(error) {
        console.log(error);
        return res.status(500).json({ "error": "Internal server error"});
    }
}