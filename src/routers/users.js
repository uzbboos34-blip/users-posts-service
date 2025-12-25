import { Router } from "express";
import userController from "../controllers/users.js";

const router = Router()

router
    .get("/users", userController.GET)
    .post("/users", userController.POST)
    .put("/users/:id",userController.PUT)
    .delete("/users/:id",userController.DELETE)

export default router


