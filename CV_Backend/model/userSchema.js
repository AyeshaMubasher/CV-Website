import { DataTypes } from "sequelize";

export const createUserModel = async(sequelize)=>{

    const User = sequelize.define('User', {
        user_id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },

        name: {
            type: DataTypes.STRING,
            allowNull: false
        },

        email:{
            type: DataTypes.STRING,
            allowNull: false,
            unique: true,
            validate: {
                isEmail: {
                    msg: "Please provide a valid email address"
                },
                notEmpty: {
                    msg: "Email is required"
                }
            }
        },

        objective:{
            type: DataTypes.STRING,
            allowNull: false
        },

        address: {
            type: DataTypes.STRING,
            allowNull: false
        },

        phone_number: {
            type: DataTypes.STRING, 
            allowNull: false
        },

        resume_url: {
            type: DataTypes.STRING
        },

        github: {
            type: DataTypes.STRING
        },

        profile_image: {
            type: DataTypes.STRING,
            allowNull: true
        },

        linkedin:{
            type: DataTypes.STRING,
            allowNull: true
        },

        facebook: {
            type: DataTypes.STRING,
            allowNull: true
        },

        instagram: {
            type: DataTypes.STRING,
            allowNull: true
        },

        fiverr: {
            type: DataTypes.STRING,
            allowNull: true
        }
    },{
        tableName: 'Users', 
        timestamps: true
    });

    return User;
}