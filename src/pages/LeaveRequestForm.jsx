// src/pages/LeaveRequestForm.jsx
import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';

const LeaveRequestForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    startDate: '',
    endDate: '',
    userId: '' // apenas admin pode preencher
  });

  useEffect(() => {
    if (id) {
      api.get(`/leave-requests/${id}`).then(res => {
        setFormData({
          startDate: res.data.startDate,
          endDate: res.data.endDate,
          userId: res.data.user?.id || ''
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
        await api.put(`/leave-requests/${id}`, formData);
      } else {
        await api.post('/leave-requests', formData);
      }
      navigate('/leave-requests');
    } catch (error) {
      alert(error.response?.data?.message || 'Erro ao salvar pedido');
    }
  };

  return (
    <div>
      <h1>{id ? 'Editar' : 'Novo'} Pedido de Férias</h1>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Data Início:</label>
          <input type="date" name="startDate" value={formData.startDate} onChange={handleChange} required />
        </div>
        <div>
          <label>Data Fim:</label>
          <input type="date" name="endDate" value={formData.endDate} onChange={handleChange} required />
        </div>
        <button type="submit">Salvar</button>
        <button type="button" onClick={() => navigate('/leave-requests')}>Cancelar</button>
      </form>
    </div>
  );
};

export default LeaveRequestForm;