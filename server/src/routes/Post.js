import express from "express";
import { createPostContoller,getAllPostController, getPostController, updatePostController, deletePostController, getRelatedPostController, searchProductController } from "../controller/Post.js";

const routes=express.Router();

routes.post('/create-post', createPostContoller);
routes.get('/get-post/:slug', getPostController);
routes.get("/get-all-posts", getAllPostController);
routes.put("/update-post/:id", updatePostController);
routes.delete("/delete-post/:id", deletePostController);
routes.get("/related-post/:pid/:cid", getRelatedPostController);
routes.get("/search/:keyword", searchProductController);
export default routes;