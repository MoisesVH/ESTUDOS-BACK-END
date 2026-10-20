import axios from 'axios'

const api = axios.create({
    baseURL: 'http://localhost:3000'
})

const inputUser = document.getElementById('user');
const inputName = document.getElementById('name');
const inputEmail = document.getElementById('email');
const inputPassword = document.getElementById('password');
const buttonRegister = document.getElementById('register');
const buttonLogin = document.getElementById('login');
let counterId = 2

buttonRegister.addEventListener('click', async () => {
    try {
        await api.post('/register', {
                id: counterId++,
                name: inputName.value,
                email: inputEmail.value,
                password: inputPassword.value
        });

    } catch (error) {
        console.log(error.response?.data?.message || error.message);
    }
});

buttonLogin.addEventListener('click', async () => {
    console.log(inputUser.value, inputPassword.value)
    try {
        await api.get("/login", {
            params: {
                user: inputUser.value,
                password: inputPassword.value
            }
        });

        console.log(response.data.message);
        
        await api.get('/users');

    } catch (error) {
        console.log(error.response?.data?.message || error.message);
    }
});