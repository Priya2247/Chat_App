export const signup=(req,res)=>{
    const {fullName,email,password}=res.body
    try{
       //hash pwd ->bcrypt

       


    }
    catch(error){

    }
}

export const login=(req,res)=>{
    res.send("Login sucessfull");
}

export const logout=(req,res)=>{
res.send("Logout sucessfull");
}