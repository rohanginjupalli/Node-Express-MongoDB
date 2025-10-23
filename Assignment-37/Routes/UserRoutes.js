import express from 'express'
export const UserApp = express.Router()

UserApp.use(express.json())

let data = [
    {id:1,name:"Rohan",salary:1000},
    {id:2,name:"Rohan",salary:2000}
]

// api routes to handle requests (all the CRUD operations)

// read all the users 
UserApp.get('/users',(req,res)=>{
    res.json({message:"all users data",payload:data})
})
// read an user by id
UserApp.get('/users/:id',(req,res)=>{
    const userId = Number(req.params.id)
    const reqUser = data.find((obj)=>{
        return obj.id == userId; 
    })
    if (!reqUser) {
        return res.status(404).json({ message: "User not found" });
    }
    res.json({message:"all users data",payload:reqUser})
})

// get body from the user
UserApp.post("/users",(req,res)=>{
    let newUser = req.body;
    data.push(newUser)
})

// update an exsisting user
UserApp.put('/users/:userid',(req,res)=>{
    let modifiedUser = req.body;
    let modifiedUserid = Number(req.params.userid);
    // to modify the array just use the splice function
    let userIndex = data.findIndex((obj)=>{
        return obj.id == modifiedUserid
    })
    if(userIndex==-1){
        res.send({message:"User Not Found"})
    }else{
        data.splice(userIndex,1,modifiedUser);
        res.send({message:"User has been updated"})
    }
    
})

// del user by id
UserApp.delete('/users/:userid',(req,res)=>{
    let delByUserId = Number(req.params.userid);
    // get index of user object
    let userIndex = data.findIndex((obj)=>{
        return obj.id == delByUserId
    })
    if(userIndex==-1){
        res.send({message:"user not found"})
    }else{
        const deletedobj = data.splice(userIndex,1);
        res.send({message:"User has been deleted"});
    }
    
})