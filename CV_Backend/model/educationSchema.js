import { DataTypes } from "sequelize";

export const createEducationModel = async(sequelize)=>{
    const Education = sequelize.define('Education', {
        education_id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },

        degree_name: {
            type: DataTypes.STRING,
            allowNull: false
        },

        institute: {
            type: DataTypes.STRING,
            allowNull: false
        },

        start_date: {
            type: DataTypes.DATE,
            allowNull: false
        },

        end_date: {
            type: DataTypes.DATE,
            allowNull: true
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
        tableName: 'Educations', 
        timestamps: true
    })

    return Education;
}