import http from 'http';
import express from 'express';

import cors from 'cors';
import envVars from './src/helper/envconfig/envVars.js';
import database from './src/helper/config/db.js'

import userRouter from './src/api/user/index.js';


const app = express();
app.use(express.json({limit:"200mb"}));
app.use(express.urlencoded({limit:"200mb",extended:true}));

const corsOption = {
  origin: "http://localhost:5173",  // ✅ no slash at end
//   credentials: true,               // ✅ lowercase 'credentials'
  optionsSuccessStatus: 200
};
app.use(cors(corsOption));

// In app.js or server.js
// app.use("/uploads", express.static("uploads"));
app.use('/assets', express.static('assets'));


app.use("/users",userRouter);


const port = envVars.PORT || 4000;

const server = http.createServer(app).listen(port, ()=> {
    console.log("Server is running in the port ===>>", port)
})

app.get("/", (req, res) => {
    res.status(200).send("Server is running");
})

