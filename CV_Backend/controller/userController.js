import { UserModel } from "../postgres/postgres.js"

export const getAllUsers= async (req, res)=>{
    try{
        const users = await UserModel.findAll();

        if(users.length == 0){
            return res.status(200).json({"error":"User not Found"})
        }

        return res.status(200).json(users)
    }
    catch(error){
        console.log(error);
        return res.status(500).json({"error":"Internal server error"});
    }
}

export const addUser = async (req, res) => {
    console.log(req.body);

    let { name, email, objective, address, phoneNumber, resume_url, profile_image, github, linkedin, facebook, instagram, fiverr} = req.body;

    const data = {
        name, email, objective, address, phoneNumber, resume_url, profile_image, github, linkedin, facebook, instagram, fiverr
    }

    try{
        await UserModel.create(data);
        return res.status(200).json({ message: "User added successfully"});
    }
    catch (error){
        console.log(error);
        return res.status(500).json({ "error": "Internal server error"});
    }
}