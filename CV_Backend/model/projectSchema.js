import { DataTypes } from "sequelize";

export const createProjectModel = async(sequelize)=>{
    const Project = sequelize.define('Project',{
        project_id:{
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },

        name: {
            type: DataTypes.STRING,
            allowNull: false
        },

        description: {
            type: DataTypes.STRING,
            allowNull: true
        },

        project_type: {
            type: DataTypes.STRING,
            allowNull: false
        },

        duration: {
            type: DataTypes.STRING,
            allowNull: false
        },

        position: {
            type: DataTypes.INTEGER,
            allowNull: false
        },

        status: {
            type: DataTypes.STRING,
            allowNull: false,
            defaultValue: "Active"
        }

    },{
        tableName: 'Projects', 
        timestamps: true
    })

    return Project
}