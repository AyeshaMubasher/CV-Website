import { DataTypes } from "sequelize";

export const createWorkExperienceModel = async(sequelize)=> {
    const WorkExperience = sequelize.define('WorkExperience', {
        work_id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },

        company_name: {
            type: DataTypes.STRING,
            allowNull: false
        },

        job_title: {
            type: DataTypes.STRING,
            allowNull: false
        },

        location: {
            type: DataTypes.STRING,
            allowNull: true
        },

        employee_type: {
            type: DataTypes.STRING,
            allowNull: true
        },

        start_date: {
            type: DataTypes.DATE
        },

        end_date: {
            type: DataTypes.DATE
        },

        is_current: {
            type: DataTypes.BOOLEAN
        },

        description: {
            type: DataTypes.STRING
        },

        company_logo: {
            type: DataTypes.STRING,
            allowNull: true
        },

        position: {
            type: DataTypes.INTEGER
        },

        status: {
            type: DataTypes.STRING
        }
    },{
        tableName: 'WorkExperiences', 
        timestamps: true
    })

    return WorkExperience
}
