import { WorkExperienceModel } from "../postgres/postgres";

export const getAllworkExpriences = async (req, res) => {
    try{
        const workExperiences = await WorkExperienceModel.findAll();

        if(workExperiences.length == 0){
            return res.status(200).json({"error":"No Work Experience found!"});
        }
        
        return res.status(200).json(workExperiences)
    }
    catch(error){
        console.log(error);
        return res.status(500).json({"error":"Internal server error!"})
    }
}

export const addWorkExprience = async (req, res) => {
    console.log(req.body);

    let { company_name, job_title, location, employee_type, start_date, end_date, is_current, description, company_logo, position, status } = req.body;

    const data = {
        company_name, job_title, location, employee_type, start_date, end_date, is_current, description, company_logo, position, status
    }

    try{
        await WorkExperienceModel.create(data)
        return res.status(200).json({ message: "Work Expericence added sucessfully"});
    }
    catch (error){
        console.log(error);
        return res.status(500).json({ "error": "Internal server error"});
    }
}