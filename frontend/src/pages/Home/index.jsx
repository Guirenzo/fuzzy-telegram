import { useEffect, useState, useRef } from "react"; //useEffect: sempre vai executar quando a pag abrir / useStates: sem o SET aonde vai estar os dados com SET é responsavel por colocar os dados dentro
import "./style.css";
import Trash from "../../assets/trash.svg";
import api from "../../services/api";

// react hook - useRef

function Home() {
  const [users, setUsers] = useState([]); //se n estivesse utulizando ele n estaria atualizando na hora

  const inputName = useRef();
  const inputAge = useRef();
  const inputEmail = useRef();

  async function getUsers() {
    const usersFromApi = await api.get("/users");

    setUsers(usersFromApi.data);
    console.log(users);
  }

  async function createUsers() {
    await api.post("/users", {
      name: inputName.current.value,
      age: inputAge.current.value,
      email: inputEmail.current.value,
    });

    getUsers()
  }

  async function deleteUsers(id) {
    await api.delete(`/users/${id}`);

    getUsers()
  }

  useEffect(() => {
    getUsers();
  }, []);

  return (
    <div className="container">
      <form>
        <h1>Cadastro de Usuários</h1>
        <input placeholder="Nome" name="name" type="text" ref={inputName} />
        <input placeholder="Idade" name="age" type="number" ref={inputAge} />
        <input placeholder="Email" name="email" type="email" ref={inputEmail} />
        <button type="button" onClick={createUsers}>
          Cadastrar{" "}
        </button>
      </form>
      
      {users.map((user) => (
        <div key={user.id} className="card"> 
          <div>
            <p>
              Nome: <span>{user.name}</span> 
            </p>
            <p>
              Idade: <span>{user.age}</span>
            </p>
            <p>
              Email: <span>{user.email}</span>
            </p>
          </div>

          <button onClick={() => deleteUsers(user.id)}>
            {" "}
            <img src={Trash} />
          </button>
        </div>
      ))}
    </div>
  );
}
//para user o map sempre precisa da "key" para identificar os itens, valor unico q n se repita no caso "id"
export default Home;
