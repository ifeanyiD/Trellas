const express = require("express");
const mongoose = require("mongoose");
require("./db");

const cors  = require("cors");
const model = require("./trella");
const users = require("./user");
const comment = require("./comment");

const app = express();

app.use(express.json())
app.use(cors());

app.put("/register", async (req, res)=>{
    try {
        const  {user, email, pwd} = req.body.register;
        const isEmail = await users.find({email});
        if(isEmail.length !== 0) return res.status(404).json("Email already exist");

        const items = await users.create({email: email, user: user,pwd: pwd});
        res.status(201).json(items)

    } catch (error) {
        console.log(error)
    }
});

app.post("/login", async (req, res)=>{
    try {
        const  {email, pwd} = req.body.login;
        const isEmail = await users.find({email, pwd}, '-pwd');
        if(isEmail.length === 0) return res.status(404).json("Email or Password not correct");
        
        res.status(201).json(isEmail)
    } catch (error) {
        console.log(error)
    }
});

app.post("/boards", async(req, res)=>{
    try {
        const {title, inviteeCode} = req.body;
        const id = req.query.id;

        const board = new model({
            title : title,
            invitee_code : inviteeCode,
            user : id
        });
        const newBoard  = await board.save();

        const findBoard = await users.findById(id, "board")

        findBoard.board.push(board._id);
        await findBoard.save()

        
        res.status(201).json(newBoard)
    } catch (error) {
        res.status(400).json(error)
    }
});

app.get("/boards", async(req, res)=>{
    try {
        const {id} = req.query;
        const getUser = await users.findById(id);
        if(!getUser) return res.status(401).json("login");

        const board = await getUser.populate("board");
        res.status(201).json(board)
    } catch (error) {
        console.log(error)
    }
})

app.put("/lists",  async(req, res)=>{
    try {
        const {lists, ids} = req.body;
        const isBoard = await model.findById(ids);
        if(!isBoard) return res.status(404).json("Not found");
            isBoard.lists = lists;
            await isBoard.save();
            res.status(201).json("Saved")
    } catch (error) {
        res.status(500).json(error)
    }
})

app.get("/getList", async(req, res)=>{
    try {
       const getList = await model.findById(req.query.ids);
       if(getList) return res.status(201).json(getList.lists);
       res.status(404).json("Not found") 
    } catch (error) {
        console.log(error)
    }
})
mongoose.connection.once("open", ()=> {
    app.listen({port : 4040, host : 'localhost'}, ()=> {
    console.log("You are listening to port 4040")
})
});
mongoose.connection.on("error", (error)=>console.log(error))

