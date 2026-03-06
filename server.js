import dotenv from 'dotenv'
dotenv.config();
import express from 'express'
import connectDb from './utils/db.js';
const app = express();
import candidateRouter from './router/candidateRouter.js'
import cors from 'cors'


const corsOption = {
    origin: "*",
    methods: ['POST', 'GET', 'PATCH', 'UPDATE', 'DELETE', 'PUT'],
    credentials: true
}

app.use(cors(corsOption));


app.get("/", (req, res) => {
    return res.status(200).json({ message: "Welcome to home page" })
});

app.use("/api/auth", candidateRouter);

const port = 5000;

connectDb().then(() => {
    app.listen(port, () => {
        console.log(`server is running on ${port}`);

    })
})

