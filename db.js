const mysql=require('mysql2')
const db=mysql.createConnection({
    host:'localhost',
    user:'root',
    password:'deeplearn25!',
    database:'loginform'
})
db.connect((err) =>{
    if(err){
    console.log("not connected")
}
    else{
        console.log("connected")

    }
})
module.exports=db;
