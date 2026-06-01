// src/pages/UserForm.jsx
import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';

const UserForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'COLLABORATOR',
    managerId: ''
  });
  const [managers, setManagers] = useState([]);

  useEffect(() => {
    // Carregar lista de managers para o select
    api.get('/users?role=MANAGER').then(res => {
      setManagers(res.data.content || res.data);
    });
    if (id) {
      api.get(`/users/${id}`).then(res => {
        const user = res.data;
        setFormData({
          name: user.name,
          email: user.email,
          password: '',
          role: user.role,
          managerId: user.manager?.id || ''
        });
      });
    }
  }, [id]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (id) {
        await api.put(`/users/${id}`, formData);
      } else {
        await api.post('/users', formData);
      }
      navigate('/users');
    } catch (error) {
      alert('Erro ao salvar usuário');
    }
  };

  return (
    <div>
      <h1>{id ? 'Editar' : 'Novo'} Colaborador</h1>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Nome:</label>
          <input name="name" value={formData.name} onChange={handleChange} required />
        </div>
        <div>
          <label>Email:</label>
          <input type="email" name="email" value={formData.email} onChange={handleChange} required />
        </div>
        <div>
          <label>Senha:</label>
          <input type="password" name="password" value={formData.password} onChange={handleChange} required={!id} />
        </div>
        <div>
          <label>Role:</label>
          <select name="role" value={formData.role} onChange={handleChange}>
            <option value="ADMIN">Admin</option>
            <option value="MANAGER">Manager</option>
            <option value="COLLABORATOR">Collaborator</option>
          </select>
        </div>
        <div>
          <label>Manager:</label>
          <select name="managerId" value={formData.managerId} onChange={handleChange}>
            <option value="">Nenhum</option>
            {managers.map(m => (
              <option key={m.id} value={m.id}>{m.name}</option>
            ))}
          </select>
        </div>
        <button type="submit">Salvar</button>
        <button type="button" onClick={() => navigate('/users')}>Cancelar</button>
      </form>
    </div>
  );
};

export default UserForm;