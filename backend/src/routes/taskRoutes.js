import express from "express";
import { prisma } from "../lib/prisma.js";

const router = express.Router();

router.get('/tasks', async (req, res) => {

    const tasks = await prisma.tasks.findMany({
        include: {
            projeto: true
        }
    });

    res.status(200).json(tasks);
})

router.get('/tasks/:id', async (req, res) => {

    const id = Number(req.params.id);

    if(!Number.isInteger(id) || id <= 0){
        return res.status(400).json({message: "ID inválido"})
    }

    const task =  await prisma.tasks.findUnique({
        where: {
            id: id
        },
        include: {
            projeto: true
        }
    })

    if(!task){
        return res.status(404).json({message: "Tarefa não encontrada"})
    }

    res.status(200).json(task);
})

router.post('/tasks', async (req, res) => {
    
    
    if(!req.body.titulo || !req.body.prioridade || !req.body.projetoId){
        return res.status(400).json({message: "Os campos título, prioridade e projetoId são obrigatórios"})
    }
    
    const prioridadeEnviada = req.body.prioridade;
    
    const prioridadesValidas = ["BAIXA", "MEDIA", "ALTA"];
    
    const verificaPrioridade = !prioridadesValidas.includes(prioridadeEnviada);
    
    if(verificaPrioridade){
        return res.status(400).json({message: "Prioridade inválida"})
    }
    
    const projetoId = Number(req.body.projetoId);

    if(!Number.isInteger(projetoId) || projetoId <= 0){
        return res.status(400).json({message: "projetoId inválido"});
    }

    const projectExists = await prisma.projects.findUnique({
        where: {
            id : projetoId
        }
    })

    if(!projectExists){
        return res.status(404).json({message: "Projeto não encontrado"})
    }

    const newTask = await prisma.tasks.create({
        data: {
            titulo: req.body.titulo,
            descricao: req.body.descricao,
            prioridade: req.body.prioridade,
            projetoId: projetoId
        }
    })

    res.status(201).json({
        message: "Tarefa criada com sucesso",
        task: newTask
    })

})

export { router };