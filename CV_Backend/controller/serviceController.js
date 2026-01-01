import { ServiceModel } from "../postgres/postgres";

export const getAllServices = async (req, res) => {
    try{
        const services = await ServiceModel.findAll();

        if(services.length == 0){
            return res.status(200).json({"error":"No services are avaliable!"});
        }

        return res.status(200).json(services);
    }
    catch{
        console.log(error);
        return res.status(500).json({"error":"Internal Server Error!"})
    }
}

export const addService = async (req, res) => {
    console.log(req.body);

    let { name, icon, discription, position, status} = req.body;

    const data = {
        name, icon, discription, position, status
    }

    try{
        await ServiceModel.create(data);
        return res.status(200).json({ message: "Service added sucessfully!"})
    }
    catch(error) {
        console.log(error);
        return res.status(500).json({ "error": "Internal server error"});
    }
}