import { SkillModel } from "../postgres/postgres";

export const getAllSkills= async (req, res) => {
    try{
        const skills = await SkillModel.findAll()

        if(skills.length == 0){
            return res.status(200).json({"error":"No Sills Found"});
        }

        return res.status(200).json(skills);
    }
    catch(error){
        console.log(error);
        return res.status(500).json({"error":""});
    }
}

export const addSkill = async (req, res) => {
    console.log(req.body);

    let { name, category, icon, discription, level, learning_resourse, position, status} = req.body;

    const data = {
        name, category, icon, discription, level, learning_resourse, position, status
    }

    try {
        await SkillModel.create(data);
        return res.status(200).json({ message: "skill added successfully!"});
    }
    catch(error) {
        console.log(error);
        return res.status(500).json({"error": "Internal server error"});
    }
}