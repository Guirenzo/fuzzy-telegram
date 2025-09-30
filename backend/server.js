import express from 'express'
import cors from 'cors'
import pkg from '@prisma/client';
const { PrismaClient } = pkg;



const prisma = new PrismaClient()


const app = express()
app.use(express.json())
app.use(cors('http://localhost:5173/'))


app.post('/users', async (req, res)=>{

    await prisma.user.create({
        data: {
            email: req.body.email,
            name: req.body.name,
            age: req.body.age
        }
    })

    res.status(201).json(req.body)
})

app.get('/users', async (req, res) =>{

    let users = []

    if (req.query){
        users = await prisma.user.findMany({
            where: {
                name: req.query.name,
                email: req.query.email,
                age: req.query.age

            }
        })

    } else {
        const users = await prisma.user.findMany()

    }

    

    res.status(200).json(users)

})

app.put('/users/:id', async (req, res) => {

    await prisma.user.update({
        where: {

            id: req.params.id

        },
        data: {
            email: req.body.email,
            name: req.body.name,
            age: req.body.age
        }
    })

    res.status(201).json(req.body)

})

app.delete('/users/:id', async (req,res) => {

    await prisma.user.delete({
        where: {
            id: req.params.id
        }
    })

    res.status(200).json({mesage: 'Usuário deletado com Sucessp!'})
})

app.listen(3000)

/* 

1) tipo de Rota / Método HTTP
2) Endereço

Criar nossas API de Usuários:
    -Criar um usuário
    -Listar todos os usuários
    -Editar um usuários
    -Deletar um usuários


HTTP STATUS:
    -2XX -> SUCESSO
    -4XX -> ERRO CLIENTE (FRONTEND)
    -5XX -> ERRO SERVIDOR (BACKEND)

MONGODB:

    -USER: guirenzopeters_db_user
    -PASSWORD:cNBwCHpsfw4uczck

*/