// src/pages/Dashboard.jsx
import { useAuth } from '../contexts/AuthContext';

const Dashboard = () => {
  const { user } = useAuth();

  return (
    <div>
      <h1>Dashboard</h1>
      <p>Bem-vindo, {user?.name}!</p>
      <p>Role: {user?.role}</p>
      <hr />
      <h3>Resumo</h3>
      <ul>
        <li>Pedidos de férias pendentes: 0</li>
        <li>Pedidos aprovados: 0</li>
        <li>Pedidos rejeitados: 0</li>
      </ul>
    </div>
  );
};

export default Dashboard;