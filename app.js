const express = require('express')
const app = express()
const userRoute = require('./routes/userRoute')
const nocache = require('nocache')
const session = require('express-session')


app.use(nocache())
app.use(express.urlencoded({extended:true}))
app.use(express.json())
app.set('view engine','hbs')
app.use(express.static('public'))

app.use(session({
    secret:'keyboard cat',
    resave:false,
    saveUninitialized:true,

}))



app.use('/',userRoute)

app.listen(3000,()=>console.log('server running on port 3000'))