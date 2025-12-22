import dotenv from 'dotenv';
dotenv.config();
import { Sequelize } from "sequelize";
import { createUserModel } from '../model/userSchema.js';
import { createEducationModel } from '../model/educationSchema.js';
import { createImageModel } from '../model/imagesSchema.js';
import { createMessageModel } from '../model/messagesSchema.js';
import { createProjectModel } from '../model/projectSchema.js';
import { createServicesModel } from '../model/servicesSchema.js';
import { createSkillsModel } from '../model/skillsSchema.js';
import { createWorkExperienceModel } from '../model/workExperienceSchema.js';

const sequelize = new Sequelize(process.env.DATABASE, process.env.USER_NAME, process.env.PASSWORD, {
  host: 'localhost',
  dialect: 'postgres'
});

let UserModel = null;
let EducationModel = null;
let ImagesModel = null;
let MessageModel = null;
let ProjectModel = null;
let ServiceModel = null;
let SkillModel = null;
let WorkExperienceModel = null;

const connection= async() => {
    try {
        await sequelize.authenticate();
        console.log('Connection has been established successfully.');

        UserModel = await createUserModel(sequelize);
        EducationModel = await createEducationModel(sequelize);
        MessageModel = await createMessageModel(sequelize);
        ImagesModel = await createImageModel(sequelize);
        ProjectModel = await createProjectModel(sequelize, ImagesModel);
        ServiceModel = await createServicesModel(sequelize);
        SkillModel = await createSkillsModel(sequelize);
        WorkExperienceModel = await createWorkExperienceModel(sequelize);

        ImagesModel.belongsTo(ProjectModel, {foreignKey: 'project_id'});
        ProjectModel.hasMany(ImagesModel, {foreignKey: 'project_id'});

        await sequelize.sync();

        console.log("Database Synced");
    } 
    catch (error) {
        console.error('Unable to connect to the database:', error);
    }
}

export {
    connection,
    EducationModel,
    ImagesModel,
    MessageModel,
    ProjectModel,
    ServiceModel,
    SkillModel,
    UserModel,
    WorkExperienceModel
}

