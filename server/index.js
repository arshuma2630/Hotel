import express from "express";
import dotenv from "dotenv";
import morgan from "morgan";
import cors from "cors";
import fileUpload from "express-fileupload";
import bodyParser from "body-parser";

import { connectToDb } from "./src/config/db.js";
import authRoutes from "./src/routes/User.js";
import postRoutes from "./src/routes/Post.js";
import categoryRoutes from "./src/routes/Category.js";

dotenv.config();

connectToDb();

const app=express();

app.use(express.json());
app.use(cors());
app.use(morgan('dev'));
app.use(fileUpload({useTempFiles:true}));

//Middleware
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({extended:true}));

const PORT=process.env.PORT || 3000;

app.get("/", (req, res)=>{
    console.log("Welcome");
});

//Routes
app.use('/api/auth', authRoutes);
app.use('/api/post', postRoutes);
app.use('/api/category', categoryRoutes);


app.listen(PORT, ()=>{
    console.log(`Server is running on port ${PORT}`);
});