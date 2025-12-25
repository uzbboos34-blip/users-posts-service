import  express  from "express";
import { config } from "dotenv";
import { userRouter, postRouter } from "./routers/index.js";
config()

const app = express()
app.use(express.json())

app.use(userRouter)
app.use(postRouter)

app.listen(process.env.PORT, () => console.log("server is running on port", process.env.PORT))
