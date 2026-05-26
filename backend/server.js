const express=require('express')
const cors=require('cors')
const bcrypt=require("bcrypt")
const dotenv=require('dotenv')
const jwt=require("jsonwebtoken")
const db=require("./db")
const app=express()

dotenv.config()

app.use(express.json())
app.use(cors())


const PORT=process.env.PORT || 5000

app.post('/register', async (req,res)=>{

console.log(req.body)

const {name,email,password}=req.body

try{

const hashedpassword=
await bcrypt.hash(password,10)

const sql=
"INSERT INTO users(name,email,password) VALUES (?,?,?)"

db.query(
sql,
[name,email,hashedpassword],
(err,result)=>{

if(err){
console.log(err)
return res.status(500).send("error")
}

res.send("registered")

})

}
catch(err){

console.log(err)

res.status(500).send("server error")

}

})


app.get('/api/users',(req,res)=>{
    db.query(`SELECT * FROM users`,(err,result)=>{
        if(err){
            console.log(err)
        }
        else{
            return res.status(200).send({
                message:"users",result
            })
        }
    })
})
app.put('/api/user/:id',(req,res)=>{
   const id=req.params.id
   const {name,email}=req.body

   const sql=` UPDATE users SET name=? ,email=? WHERE id=?`

   db.query(sql,[id,name,email],(err,result)=>{
      if(err){
         return res.status(500).json({
            message:"error while updating user"
         })
      }
      else{
         return res.status(200).send({
            message:"user updated"
         })
      }
   })
})

app.delete('/api/delete/:id',(req,res)=>{
   const id=req.params.id

   const sql=`DELETE FROM users where id=?`

   db.query(sql,[id],(err,result)=>{
      if(err){
         return res.status(500).send({
            message:"failed to delete user"
         })
      }
      else{
         return res.status(200).send({
            message:"user deleted"
         })
      }
   })
})


app.post("/api/login", (req, res) => {

   const { email, password } = req.body;

   console.log(req.body);

   const sql = "SELECT * FROM users WHERE email = ?";

   db.query(sql, [email], async (err, result) => {

      if (err) {
         return res.status(500).json(err);
      }

      if (result.length === 0) {
         return res.status(404).json({
            message: "User not found"
         });
      }

      const user = result[0];

      console.log(password);
      console.log(user.password);

      const isMatch = await bcrypt.compare(
         password,
         user.password
      );

      if (!isMatch) {
         return res.status(401).json({
            message: "Invalid password"
         });
      }

      const token = jwt.sign(
         {
            id: user.id,
            email: user.email
         },
         "SECRET_KEY"
      );

      res.json({
         message: "Login successful",
         token,
         user
      });

   });

});
// app.post('/login',(req,res)=>{
//     const{email,password}=req.body
//  const sql="SELECT *  FROM  users WHERE email =?"

//     db.query(sql ,[email],async(err,result)=>{
//         if(err) console.log(err);
        
//         if(result.length === 0){
//             return res.status(404).send("user not found")
//         }    

//         const user=result[0]
//         const isMatch=await bcrypt.compare(password ,user.password)

//         if(!isMatch) {
//             return res.status(401).send("wrong password")
//         }

//         const token=jwt.sign(
//             { id: user.id,email:user.email},
//             "secretkey",
//             {expiresIn:"1h"}

//         );
//         res.json({token,user})

//     })
// })

// app.patch('/:id',(req,res)=>{
//     const id =req.params.id
//     const {name,email,password}=req.body

//     const sql ="UPDATE users SET (name=?,email=?,password=?) Where id=?"
//     db.query(sql,[name,email,password],(err,result)=>{
//         if(err){
//             console.log("error while updating data",err);
            
//         }
//         else{
//             res.status(200).json({message:"user updated",result})
//         }
//     })
// })
function verfyToken(req,res,next){
    const token=req.headers["authorization"];
    if (!token) return res.status(403).send('no token')
        try{
    const decode=jwt.verify(token,"secretkey")
    req.user =decode
    next()
}
catch(err){
    return res.status(401).send("invalid token")
}
}
app.get("/dashboard",verfyToken,(req,res)=>{
    res.send("welcome to dashboard");
})
app.listen(PORT,()=>{
    console.log("your server is running on port", PORT);
    
})
