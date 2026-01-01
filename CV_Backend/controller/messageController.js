import { MessageModel } from "../postgres/postgres";

export const getAllMessages = async (req, res) => {
    try{
        const messages = MessageModel.findAll();

        if(messages.length == 0){
            return res.status(200).json({"error":"No message found!"});
        }

        return res.status(200).json(messages);
    }
    catch(error){
        console.log(error);
        return res.status(500).json({"error":"Internal server error!"})
    }
}

export const addMessage = async (req, res) => {
    console.log(req.body);

    let { sender_name, sender_email, message, meeting_avaliability, status} = req.body;

    const data = {
        sender_name, sender_email, message, meeting_avaliability, status
    }

    try{
        await MessageModel.create(data);
        return res.status(200).json({ message: "Message added sucessfully"});
    }
    catch(error) {
        console.log(error);
        return res.statu(500).json({ "error": "Internal server error"});
    }
}