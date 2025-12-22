import { DataTypes } from "sequelize";

export const createServicesModel = async(sequelize)=>{

    const Service = sequelize.define('Service', {
        service_id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },

        name: {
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

        position: {
            type: DataTypes.INTEGER,
            allowNull: false
        },

        status: {
            type: DataTypes.STRING,
            defaultValue: "Active"
        }
    },{
        tableName: 'Services', 
        timestamps: true
    })

    return Service
}