import express from "express";
import cors from "cors";
import { connection } from "./postgres/postgres.js";
import router from "./view/routes.js";

const app=express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(router);

const PORT = 8000;

app.listen(PORT,()=>{
    console.log(`Server is running at PORT ${PORT}`);
});

 
connection();

