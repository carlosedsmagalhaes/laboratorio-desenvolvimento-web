import { useUsers } from "../hooks/useUsers";
import { useState } from "react";

export const User = () => {
  const { users, addUser } = useUsers();
  const [name, setName] = useState("");

  return (
    <div>
      <h2>Usuários</h2>
      <input type="text" placeholder="Nome do usuário" value={name} onChange={(e) => setName(e.target.value)} />
      <button onClick={() => addUser(name)}>Adicionar usuário</button>
      <ul>
        {users.map((user: any) => (
          <li key={user.id}>{user.name}</li>
        ))}
      </ul>
    </div>
  );
};
