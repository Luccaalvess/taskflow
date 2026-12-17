import './App.css';
import api from './services/api';
import { useState, useEffect } from 'react';

function App() {

  const [projects, setProjects] = useState([]);
  const [tasks, setTasks] = useState([]);


  useEffect(() => {

    async function getProjects() {
      const response = await api.get('/projects');
      setProjects(response.data);
      console.log(response.data)
    }

    async function getTasks() {
      const response = await api.get('/tasks');
      setTasks(response.data);
      console.log(response.data)
    }

    getProjects();
    getTasks();

  }, []);

  const tarefasPendentes = tasks.filter(task => {
    return task.status === "PENDENTE";
  });

  const tarefasEmAndamento = tasks.filter(task => {
    return task.status === "EM_ANDAMENTO";
  })

  const tarefasConcluidas = tasks.filter(task => {
    return task.status === "CONCLUIDA";
  })

  async function concluirTarefa(id) {

    try {
      await api.put(`/tasks/${id}`, {
        status: "CONCLUIDA"
      })
  
      setTasks(tasks.map(task => {
        return task.id === id ? { ...task, status: "CONCLUIDA" } : task;
      }))
      
    } catch (error) {
      console.error("Erro ao concluir tarefa:", error);
    }
  }

  return (
    <main>
      <aside>
        <h1>TaskFlow</h1>
        <p className='active'>Dashboard</p>
        <p>Projetos</p>
        <p>Tarefas</p>
      </aside>
      {/* <p>Organize seus projetos e tarefas em um só lugar</p> */}

      <section>
        <h2>Dashboard</h2>

        <h3>Minhas tarefas</h3>

        {tasks.map(task => (
          <div key={task.id} className='task-item'>
            <h4>{task.titulo}</h4>
            <p>Projeto: {task.projeto.nome}</p>

            <div className='task-badges'>
              <span className={`task-priority ${task.prioridade.toLowerCase()}`}>
                {task.prioridade}
              </span>

              <span className={`task-status ${task.status.toLowerCase()}`}>
                {task.status}
              </span>
            </div>

            <p className='task-deadline'>
              Prazo: {task.prazo ? new Date(task.prazo).toLocaleDateString('pt-BR') : "Sem prazo definido"}
            </p>

            {task.status !== "CONCLUIDA" ?
              <button onClick={() => concluirTarefa(task.id)}>
                Concluir Tarefa
              </button>
              : null
            }
          </div>
        ))}

        <div className='cards'>

          <div className='card'>
            <h3>Projetos</h3>
            <p>{projects.length}</p>
          </div>

          <div className='card'>
            <h3>Tarefas</h3>
            <p>{tasks.length}</p>
          </div>

          <div className='card'>
            <h3>Pendentes</h3>
            <p>{tarefasPendentes.length}</p>
          </div>

          <div className='card'>
            <h3>Em andamento</h3>
            <p>{tarefasEmAndamento.length}</p>
          </div>

          <div className='card'>
            <h3>Concluídas</h3>
            <p>{tarefasConcluidas.length}</p>
          </div>

        </div>
      </section>
    </main>
  )
}

export default App
