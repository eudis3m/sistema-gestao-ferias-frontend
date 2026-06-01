// src/pages/LeaveRequestsList.jsx
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../contexts/AuthContext';

const LeaveRequestsList = () => {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  const fetchRequests = async () => {
    try {
      const response = await api.get('/leave-requests?size=100');
      setRequests(response.data.content || response.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  const updateStatus = async (id, status) => {
    try {
      await api.patch(`/leave-requests/${id}/status?status=${status}`);
      fetchRequests();
    } catch (error) {
      alert(error.response?.data?.message || 'Erro ao atualizar status');
    }
  };

  if (loading) return <div>Carregando...</div>;

  return (
    <div>
      <h1>Pedidos de Férias</h1>
      <Link to="/leave-requests/new">
        <button>+ Novo Pedido</button>
      </Link>
      <table border="1" cellPadding="8" style={{ marginTop: '20px', width: '100%' }}>
        <thead>
          <tr>
            <th>Colaborador</th>
            <th>Início</th>
            <th>Fim</th>
            <th>Status</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          {requests.map(req => (
            <tr key={req.id}>
              <td>{req.user?.name}</td>
              <td>{req.startDate}</td>
              <td>{req.endDate}</td>
              <td>{req.status}</td>
              <td>
                {req.status === 'PENDING' && (
                  <>
                    {(user?.role === 'ADMIN' || user?.role === 'MANAGER') && (
                      <>
                        <button onClick={() => updateStatus(req.id, 'APPROVED')}>Aprovar</button>
                        <button onClick={() => updateStatus(req.id, 'REJECTED')}>Rejeitar</button>
                      </>
                    )}
                    {req.user?.id === user?.id && (
                      <Link to={`/leave-requests/edit/${req.id}`}>Editar</Link>
                    )}
                  </>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default LeaveRequestsList;