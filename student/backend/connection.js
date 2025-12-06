const mongoose = require('mongoose');

mongoose.connect("mongodb+srv://arva:arvamongodb@cluster0.ikgxbt1.mongodb.net/?appName=Cluster0")
    .then(() => {
    console.log("connected")
    })
    .catch((err) => {
    console.log(err)
})