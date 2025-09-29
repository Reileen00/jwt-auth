const express = require('express');

const app = express();

app.post('/signup', (req, res) => {
    const user= req.body.user;
    const password= req.body.password;
    users.push({user, password});
    res.status(201).send('User created');
});

const JWT_SECRET = 'your_jwt_secret';

app.post('/signin', (req, res) => {
    const user= req.body.user;
    const password= req.body.password;
    const foundUser = users.find(u => u.user === user && u.password === password);
    if (foundUser) {
        const token = jwt.sign({ user }, JWT_SECRET, { expiresIn: '1h' });
        res.send({token})
        user.token = token;
        res.status(200).json({ token });
        
    } else {
        res.status(401).send('Invalid credentials');
    }
});

app.use(express.json());

function auth(req,res,next){
    const token=req.headers.authorization;

    if(token){
        jwt.verify(token,JWT_SECRET,(err,decoded)=>{
            if(err){
                return res.status(401).send('Invalid token');
            }else{
                req.user=decoded.user;
                next();
            }
        });    
    }else{
        return res.status(401).send('No token provided');
    }
}

app.get('/me', auth, (req, res) => {
    res.send({ user: req.user });
});

app.get("/",function(req,res){
    res.sendFile("./public/index.html");
})

app.listen(3000);