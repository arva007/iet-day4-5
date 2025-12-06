const express = require("express")
require("./connection")
const stuModel = require("./model/studentmodel")
var cors= require('cors')
const app = express()

app.use(express.json())
app.use(cors())
app.get('/', (req, res) => {
  res.send('Hello World')
})
app.get('/sample', (req, res) => {
    res.send('sample message')
})
app.post("/add",async(req,res)=>{
  await stuModel(req.body).save()
  res.send("data added")
})
app.get("/view", async (req,res) => {
  var data = await stuModel.find()
  res.send(data)
})
app.delete("/remove/:id",async(req,res)=> {
  await stuModel.findByIdAndDelete(req.params.id)
  res.send("data deleted")
})
app.put("/update/:id", async (req, res) => {
  await stuModel.findByIdAndUpdate(req.params.id,req.body)
  res.send("data updated")
})

app.listen(3000, () => {
    console.log('Server is running')

    })
    
