const app = require("./src/app")
require("dotenv").config()
let connectToDB = require("./src/config/database")

connectToDB()

app.listen(3000,()=>{
    console.log("server running at port 3000")
})