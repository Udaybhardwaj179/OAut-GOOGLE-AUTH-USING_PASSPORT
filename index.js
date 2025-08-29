const express = require("express")
const passport = require("passport")
const session = require("express-session")
const app = express();
require("./auth/google")
const port= 8000;

app.use(session({
    secret: 'abcde',
    resave: false,
    saveUninitialized: true
}))
app.use(passport.initialize())
app.use(passport.session())


app.get('/',(req,res)=>{
    res.send('<a href="/auth/google">LOGIN WITH GOOGLE</a>')
})

app.get('/auth/google',
  passport.authenticate('google', { scope: ['profile', 'email' ] }));

app.get('/auth/google/callback', 
  passport.authenticate('google', 
    { 
        failureRedirect: '/' ,
        successRedirect:'/profile',
        


    }),
 );

function authCheck(req,res,next){
    if(req.isAuthenticated()){   //isAuthenticated -->passport method to check if the user is loged in or not
        return next()
    } 
    res.redirect('/')
}
app.get('/profile',authCheck,(req,res)=>{
    
    console.log(req.user);
    
    res.send( `<h1>WELCOME TO THE PROFILE PAGE ${req.user.displayName}</h1>
                <img src= "${req.user.photos[0].value}" />
                <a href='/logout'>LOGOUT</a>
        `)
})
app.get('/logout',(req,res)=>{
    req.logout(()=>{
        res.redirect('/')
    })
})
app.listen(port,()=>{
    console.log("server started");
    
})