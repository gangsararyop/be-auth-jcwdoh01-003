import express, { Application, json } from "express";
import cors from "cors";
import authRouter from "./routes/auth.route";
import userRouter from "./routes/user.route";

const app: Application = express();

const PORT = 8000;

app.use(cors());

app.use(json());

app.use("/auth", authRouter);
app.use("/users", userRouter);

app.listen(PORT, () => console.log("Application running on PORT ", PORT));
