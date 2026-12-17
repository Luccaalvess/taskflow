import './App.css'

function App() {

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
            <p>12</p>
          </div>

          <div className='card'>
            <h3>Tarefas</h3>
            <p>28</p>
          </div>

          <div className='card'>
            <h3>Pendentes</h3>
            <p>8</p>
          </div>

        </div>
      </section>
    </main>
  )
}

export default App
