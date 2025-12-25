import { Router } from "express";
import postController from "../controllers/posts.js";

const router = Router()

router
    .get("/posts", postController.GET)
    .post("/posts", postController.POST)
    .put("/posts/:id",postController.PUT)
    .delete("/posts/:id",postController.DELETE)

export default router


