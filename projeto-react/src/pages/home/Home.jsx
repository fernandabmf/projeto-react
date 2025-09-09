import { useEffect, useState, useRef } from 'react'
import './Home.css'
import Trash from '../../assets/trash.svg'
import Edit from '../../assets/update.svg'
import api from '../../services/api'

function Home() {
  const [users, setUsers] = useState([]) 
  const [selectedUser, setSelectedUser] = useState(null) // controla o usuário sendo editado
  const [formData, setFormData] = useState({ name: "", age: "", email: "" })

  const inputName = useRef()
  const inputAge = useRef()
  const inputEmail = useRef()

  async function getUsers() {
    const usersFromApi = await api.get('/usuarios')
    setUsers(usersFromApi.data)
  }

  async function createUsers() {
    await api.post('/usuarios', {
      name: inputName.current.value,
      age: inputAge.current.value,
      email: inputEmail.current.value
    })
    getUsers()
  }

  async function deleteUsers(id) {
    await api.delete(`/usuarios/${id}`)
    getUsers()
  }

  async function updateUser(e) {
    e.preventDefault()
    if (!selectedUser) return

    await api.put(`/usuarios/${selectedUser.id}`, {
      name: formData.name,
      email: formData.email,
      age: Number(formData.age)
    })

    setSelectedUser(null) // fecha modal
    getUsers() // atualiza lista
  }

  useEffect(() => {
    getUsers()
  }, [])

  return (
    <div className='container'>
      <form action="">
        <h1>Cadastro de Usuários</h1>
        <input placeholder="Nome" type="text" ref={inputName} />
        <input placeholder="Idade" type="number" ref={inputAge}/>
        <input placeholder="E-mail" type="email" ref={inputEmail} />
        <button type='button' onClick={createUsers}>Cadastrar</button>
      </form>

      {users.map((user) => (
        <div key={user.id} className='card'>
          <div>
            <p>Nome: <span>{user.name}</span></p>
            <p>Idade: <span>{user.age}</span></p>
            <p>Email: <span>{user.email}</span></p>
          </div>

          <button 
            className='edit' 
            onClick={() => {
              setSelectedUser(user)
              setFormData({ ...user }) // preenche o form com os dados atuais
            }}
          >
            <img src={Edit} alt="Icone de edição" />
          </button>

          <button onClick={() => deleteUsers(user.id)}>
            <img src={Trash} alt="Icone de lixeira" />
          </button>
        </div>
      ))}

      {/* Modal de edição */}
      {selectedUser && (
        <div className="modal-overlay">
          <div className="modal">
            <h2>Editar Usuário</h2>
            <form onSubmit={updateUser}>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Nome"
              />
              <input
                type="number"
                name="age"
                value={formData.age}
                onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                placeholder="Idade"
              />
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="E-mail"
              />
              <div className="modal-actions">
                <button type="submit">Salvar</button>
                <button type="button" onClick={() => setSelectedUser(null)}>Cancelar</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default Home
