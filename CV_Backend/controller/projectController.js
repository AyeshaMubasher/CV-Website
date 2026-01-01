import { ProjectModel } from "../postgres/postgres";

export const getAllProject = async (req, res) => {
    try{
        const projects = await ProjectModel.findAll();

        if(projects.length == 0){
            return res.status(200).json({"error":"no project found!"});
        }

        return res.status(200).json(projects);
    }
    catch{
        console.log(error);
        return res.status(500).json({"error":"Internal Server Error!"});
    }
}

export const addPoriject = async (req, res) => {
    console.log(req.body);

    let { name, description, project_type, duration, position, status} = req.body;

    const data = {
        name, description, project_type, duration, position, status
    }

    try{
        await ProjectModel.create(data);
        return res.status(200).json({ message: "project added successfully"});
    }
    catch(error) {
        console.log(error);
        return res.status(500).json({"error": "Inetrnal server error"});
    }
}