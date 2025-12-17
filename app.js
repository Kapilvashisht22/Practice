const express=require("express");
const app=express();
const path=require("path");
const ejsMate=require("ejs-mate");
app.set("views",path.join(__dirname,"/views"));
app.set("view engine","ejs");
// app.engine('ejs',ejsMate);
// app.use(express.static(path.join(__dirname,'views','public')));


app.get("/",(req,res)=> {
    console.log("request received");
    res.render("index.ejs");
});


let port=8080;
app.set("view engine","ejs");
app.listen(port,()=>{
    console.log(`app is listening on the port ${port}`);
});