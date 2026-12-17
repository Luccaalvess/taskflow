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

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({ message: "ID inválido" })
    }

    const task = await prisma.tasks.findUnique({
        where: {
            id: id
        },
        include: {
            projeto: true
        }
    })

    if (!task) {
        return res.status(404).json({ message: "Tarefa não encontrada" })
    }

    res.status(200).json(task);
})

router.post('/tasks', async (req, res) => {

    if (!req.body.titulo || !req.body.prioridade || !req.body.projetoId) {
        return res.status(400).json({ message: "Os campos título, prioridade e projetoId são obrigatórios" })
    }

    const prioridadeEnviada = req.body.prioridade;

    const prioridadesValidas = ["BAIXA", "MEDIA", "ALTA"];

    const verificaPrioridade = !prioridadesValidas.includes(prioridadeEnviada);

    if (verificaPrioridade) {
        return res.status(400).json({ message: "Prioridade inválida" })
    }

    const projetoId = Number(req.body.projetoId);

    if (!Number.isInteger(projetoId) || projetoId <= 0) {
        return res.status(400).json({ message: "projetoId inválido" });
    }

    const projectExists = await prisma.projects.findUnique({
        where: {
            id: projetoId
        }
    })

    if (!projectExists) {
        return res.status(404).json({ message: "Projeto não encontrado" })
    }

    let data = null

    if(req.body.prazo){

        data = new Date(req.body.prazo);

        if(isNaN(data.getTime())){
            return res.status(400).json({message: "Data inválida"})
        }
    }
    
    const newTask = await prisma.tasks.create({
        data: {
            titulo: req.body.titulo,
            descricao: req.body.descricao,
            prioridade: req.body.prioridade,
            prazo: data,
            projetoId: projetoId
        }
    })

    res.status(201).json({
        message: "Tarefa criada com sucesso",
        task: newTask
    })

})

router.put('/tasks/:id', async (req, res) => {

    try {
        const id = Number(req.params.id);

        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({ message: "ID inválido" });
        }

        const task = await prisma.tasks.findUnique({
            where: {
                id: id
            }
        })

        if (!task) {
            return res.status(404).json({ message: "Tarefa não encontrada" })
        }

        const dadosAtualizacao = { ...req.body };
        
        const camposPermitidos = ["titulo", "descricao", "prioridade", "prazo", "projetoId"];

        const camposEnviados = Object.keys(req.body);
        
        if (camposEnviados.length === 0) {
            return res.status(400).json({ message: "Envie pelo menos um campo para atualizar" })
        }

        const verificaCamposEnviados = camposEnviados.some(campo => !camposPermitidos.includes(campo))

        if (verificaCamposEnviados) {
            return res.status(400).json({ message: "Campo inválido" })
        }

        if(camposEnviados.includes("prazo") && dadosAtualizacao.prazo != null){

            const data = new Date(dadosAtualizacao.prazo);

            if(isNaN(data.getTime())){
                return res.status(400).json({message: "Data inválida"})
            }

            dadosAtualizacao.prazo = data
        }

        const prioridadesValidas = ["BAIXA", "MEDIA", "ALTA"];

        // if (req.body.prioridade) {
        if (camposEnviados.includes("prioridade")) {
            const verificaPrioridade = !prioridadesValidas.includes(req.body.prioridade);

            if (verificaPrioridade) {
                return res.status(400).json({ message: "Prioridade inválida" })
            }
        }

        // if (req.body.projetoId) {
        if (camposEnviados.includes("projetoId")) {

            const projetoId = Number(req.body.projetoId);

            dadosAtualizacao.projetoId = projetoId;

            if (Number.isInteger(projetoId) && projetoId > 0) {
                const projeto = await prisma.projects.findUnique({
                    where: {
                        id: projetoId
                    }
                })

                if (!projeto) {
                    return res.status(404).json({ message: "Projeto não encontrado" })
                }

            } else {
                return res.status(400).json({ message: "Projeto inválido" })
            }
        }

        const tarefaAtualizada = await prisma.tasks.update({
            where: {
                id: id
            },
            data: dadosAtualizacao
        })

        res.status(200).json({
            message: "Tarefa atualizada",
            tarefaAtualizada: tarefaAtualizada
        })

    } catch (error) {

        if (error.code === "P2025") {
            return res.status(404).json({ message: "Tarefa não encontrado" });
        } else {
            return res.status(500).json({ message: "Erro interno do servidor" });
        }
    }
});

router.delete('/tasks/:id', async (req, res) => {

    try {

        const id = Number(req.params.id);

        if (!Number.isInteger(id) || id <= 0) {

            return res.status(400).json({ message: "ID inválido" })
        }

        const tarefa = await prisma.tasks.findUnique({
            where: {
                id: id
            }
        });

        if (!tarefa) {
            return res.status(404).json({ message: "Tarefa não encontrada" })
        }

        await prisma.tasks.delete({
            where: {
                id: id
            }
        })

        res.status(200).json({ message: "Tarefa deletada com sucesso" })

    } catch (error) {

        if (error.code === "P2025") {
            return res.status(404).json({ message: "Tarefa não encontrada" })
        } else {
            return res.status(500).json({ message: "Erro interno do servidor" })
        }
    }

});

export { router };