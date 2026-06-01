// src/pages/UsersList.jsx
import { useState, useEffect } from 'react';
import api from '../services/api';
import { useAuth } from '../contexts/AuthContext';

const UsersList = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await api.get('/users');
        setUsers(response.data.content || response.data);
      } catch (error) {
        console.error('Erro ao carregar usuários', error);
      } finally {
        setLoading(false);
      }
    };
    if (user?.role === 'ADMIN') {
      fetchUsers();
    } else {
      setLoading(false);
    }
  }, [user]);

  if (loading) return <div>Carregando...</div>;

  return (
    <div>
      <h1>Gerenciar Colaboradores</h1>
      <button onClick={() => alert('Abrir formulário de novo usuário')}>
        + Novo Colaborador
      </button>
      <table border="1" cellPadding="8" style={{ marginTop: '20px', width: '100%' }}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Nome</th>
            <th>Email</th>
            <th>Role</th>
            <th>Manager</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          {users.map(u => (
            <tr key={u.id}>
              <td>{u.id}</td>
              <td>{u.name}</td>
              <td>{u.email}</td>
              <td>{u.role}</td>
              <td>{u.manager?.name || '-'}</td>
              <td>
                <button>Editar</button>
                <button style={{ marginLeft: '8px' }}>Remover</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default UsersList;