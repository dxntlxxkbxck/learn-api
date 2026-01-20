import express from 'express';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const HOSTNAME = process.env.HOSTNAME || "localhost";
const PORT = process.env.PORT || 3000;

const users = [];


const cars = [
    {model: "audi", type: "a6"},
    {audi: "a6"},
    {audi: "a6"},
    {audi: "a6"},
];

const contacts = [
    {name: "Uebok Nerealniy"},
    {age: "19"},
    {status: "bomj"}
]

let currentUser = {
    name: 'Savok',
    age: '200',
    city: 'SPB'
}

let smoke = {
    type: 'Vape',
    do: 'puff',
    time: '0,2 sec',
    result: 'smoke'
}

async function main() {

    app.use(express.json());

    app.get("/users/create", (req, res) => {
        const user = {
            email: 'ZhenekSecret@kettory.ru',
            name: {
                firstname: 'Женек',
                lastname: 'Поп'
        }
    }
        users.push(user)
        res.send('Пользователь добавлен')
    })

    app.get("/users/list", (req, res) => {
        res.json(users);
    })

    app.get("/users/find/:email", (req, res) => {
        const email = req.params.email;
        const foundUser = users.find(user => user.email === email);

        if (foundUser) {
            res.json(foundUser);
        } else {
            res.status(404).json({ error: 'Пользователь не найден' });
        }
    });

    app.get("/products", (req, res) => {
       console.log('Сделан запрос');
       res.send('OK');
    });

    app.get("/cars", (req, res) => {
        res.send(cars);
    });

    app.get("/contacts", (req, res) => {
        res.send(contacts);
    })

    app.get("/user", (req, res) => {
        res.send(currentUser);
    })

    app.get("/puff", async (req, res) => {
        res.send(smoke);
    })

    app.listen(PORT, () => {
        console.log(`Сервер на http://${HOSTNAME}:${PORT}/`);
    });

}

main();