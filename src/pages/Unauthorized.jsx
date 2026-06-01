// src/pages/Unauthorized.jsx
import { Link } from 'react-router-dom';

const Unauthorized = () => {
  return (
    <div style={{ textAlign: 'center', marginTop: '2rem' }}>
      <h1>403 - Acesso Negado</h1>
      <p>Você não tem permissão para acessar esta página.</p>
      <Link to="/dashboard">Voltar ao Dashboard</Link>
    </div>
  );
};

export default Unauthorized;