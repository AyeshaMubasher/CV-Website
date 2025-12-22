import { DataTypes } from "sequelize";

export const createSkillsModel = async(sequelize)=>{

    const Skill = sequelize.define('Skill',{
        skill_id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },

        name: {
            type: DataTypes.STRING,
            allowNull: false
        },

        category: {
            type: DataTypes.STRING,
            allowNull: false
        },

        icon: {
            type: DataTypes.STRING,
            allowNull: true
        },

        description: {
            type: DataTypes.STRING,
            allowNull: true
        },

        level: {
            type: DataTypes.STRING,
            allowNull: false
        },

        learning_resource: {
            type: DataTypes.STRING,
            allowNull: true
        },

        position: {
            type: DataTypes.INTEGER,
            allowNull: false
        },

        status: {
            type: DataTypes.STRING,
            defaultValue: "Active"
        }
    },{
        tableName: 'Skills', 
        timestamps: true
    })

    return Skill;
}