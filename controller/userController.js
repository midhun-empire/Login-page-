const user = 'midhun'
const pass = '123'


const loadLogin = async(req,res)=>{
    try {
        if(req.session.user){
            res.render('home')
        }else{
            res.render('login')
        }
        
    } catch (error) {
        console.error(error);
        
    }
}


const login = async(req,res)=>{
    try {
        
        const {username ,password} = req.body

        if(username===user && password===pass){
            req.session.user = username
            res.render('home')
        }else{
            res.render('login',{msg:'Invalid credentials'})
        }

          
    } catch (error) {
        console.error(error);
        
    }
}


const logout = async (req,res)=>{
    try {
        req.session.destroy()
        res.redirect('/')
    } catch (error) {
        console.error(error);
        
    }
}

module.exports={
    loadLogin,
    login,
    logout
}