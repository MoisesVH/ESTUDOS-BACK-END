import express from 'express';
import cors from 'cors'

const app = express();
app.use(express.json());
app.use(cors())


const users = [
    {
        id: 1,
        email: 'admin@example.com',
        name: 'admin',
        password: 'admin'
    }
]

app.get('/users', (req, res) => {
    res.send(users);
});

app.get('/login', (req, res) => {
     const user = users.find((user) => {
        return (
            (req.query.user === user.email || req.query.user === user.name) &&
            req.query.password === user.password
        );
    });

    if (!user) {
        return res.status(401).json({
            message: 'Credenciais inválidas'
        });
    }

    res.status(200).json({
        message: 'Login bem-sucedido'
    });
});


app.post('/register', (req, res) => {
    users.push(req.body);
    res.status(201).json({ message: 'Usuário registrado com sucesso' });
});

app.listen(3000, () => {
  console.log('Servidor rodando na porta 3000');
});