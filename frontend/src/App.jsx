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
    
    async function getTasks(){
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
