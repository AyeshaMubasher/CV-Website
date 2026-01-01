import { DataTypes } from "sequelize";

export const createImageModel = async(sequelize)=>{
    const Image = sequelize.define('Image', {
        image_id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },

        project_id: {
            type: DataTypes.INTEGER,
            allowNull: false,
            references: {
                model: 'Projects',
                key: 'project_id'
            },
            onDelete: 'CASCADE'
        },

        image_url: {
            type: DataTypes.STRING,
            allowNull: false
        },

        is_thumbnail: {
            type: DataTypes.BOOLEAN,
            allowNull: false,
            defaultValue: false
        },

        position: {
            type: DataTypes.INTEGER,
            allowNull: false
        }
    }, {
        tableName: 'Images', 
        timestamps: true
    })

    return Image
}