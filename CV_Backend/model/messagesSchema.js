import { DataTypes } from "sequelize";

export const createMessageModel= (sequelize)=> {
    const Message = sequelize.define('Message', {
        message_id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },

        sender_name: {
            type: DataTypes.STRING,
            allowNull: false
        },

        sender_email:{
            type: DataTypes.STRING,
            allowNull: false
        },

        message: {
            type: DataTypes.STRING,
            allowNull: false
        },

        meeting_availability: {
            type: DataTypes.STRING,
            allowNull: true
        },

        status: {
            type: DataTypes.STRING,
            defaultValue: "Pending"
        }
    },{
        tableName: 'Messages', 
        timestamps: true
    })

    return Message
}