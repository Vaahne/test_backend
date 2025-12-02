import express from 'express';
import cors from 'cors';
import {createServer} from 'http';
import dotenv from 'dotenv';
import pool from './db/conn.mjs';

dotenv.config();
const app = express();
app.use(express.json());
app.use(cors());


app.get('/',(req,res)=>{
    res.send("Backend running");
})

app.use((req,res,next)=>{
    console.log("Request body:", req.body);
    next();
});

app.post('/add-user',async (req,res)=>{

    try{
        const {name,phone,email} = req.body;

        const result = await pool.query(
            "INSERT INTO users (name,phone,email) VALUES ($1,$2,$3) RETURNING *",
            [name,phone,email]
        );

        res.json({
            message: "User saved successfully",
            user: result.rows[0]
        })

    }catch(err){
        console.error(err);
        res.status(500).json({error:"Database Error"});
    }

});

const PORT = process.env.PORT;
const server = createServer(app);

server.listen(PORT,(req,res)=>{
    console.log(`Listening to PORT: ${PORT}`)
});