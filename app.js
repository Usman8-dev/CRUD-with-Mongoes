const express = require('express');
const app = express();

const userModel = require('./usermodel');

app.get("/", function(req, res){
    res.send("Hello world")
})

// create 
app.get("/create", async(req, res) => {
    let createuser = await userModel.create({
        name : "Muhammad Usman",
        username : 'usman12345',
        email: 'abc@gmail.com'
    })

    res.send(createuser);
})

// update 
app.get("/update", async(req, res) => {
    let updateuser = await userModel.findOneAndUpdate(
        {name: "Muhammad Usman"},
        {name: 'Muhammad Shahzaib'},
        {new: true}
    )

    res.send(updateuser);
})

// find 
app.get("/read", async(req, res) => {

    let user = await userModel.find();
    // let user = await userModel.find({name: 'Muhammad Shahzaib'});

    res.send(user);
})

// delete 
app.get("/delete", async(req, res) => {

    let user = await userModel.findOneAndDelete({name: 'Muhammad Usman'});
    res.send(user);
})

app.listen(3000);