const express=require('express');
const mysql=require('./db')
const bcrypt=require('bcrypt')
const app=express();
app.use(express.json())
app.use(express.static('public'))

app.post('/register', async(req,res) =>{
    let{email,password}=req.body;
    console.log(req.body)
    let hash=await bcrypt.hash(password,10)
    let sql='INSERT INTO users(email,password) VALUES(?,?)'
    mysql.query(sql,[email,hash],(err)=>{
        if(err){
            res.send({message:"reg not succ"})
        }else{
            res.send({message:"succc"})
        }

    })
})

app.post('/login',(req,res)=>{
    let{email,password}=req.body;
    let sql='select * from users where email=?'
    mysql.query(sql,[email],async(err,result) =>{
        if(err){
            res.send({message:"user"})
        }
        let match= await bcrypt.compare(password,result[0].password)
        if(match){
            res.send({message:'login'})
        }else{
            res.send({message:'not login'})
        }

    })
})




app.listen(3000,() =>{
    console.log("server running")
})