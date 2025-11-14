import { useNavigate } from 'react-router-dom';
import useAuth from '../hooks/useAuth';

export default function Navbar() {
  const user = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/');
  };

  return (
    <nav className="bg-blue-600 text-white p-4 flex justify-between items-center">
      <span className="font-bold text-lg">EstudaFácil</span>
      <div className="flex gap-4">
        {user?.tipo === 'professor' && (
          <>
            <a href="/professor" className="hover:underline">Dashboard</a>
            <a href="/professor/criar-aula" className="hover:underline">Nova Aula</a>
          </>
        )}
        {user?.tipo === 'aluno' && (
          <>
            <a href="/aluno" className="hover:underline">Minhas Tarefas</a>
            <a href="/aluno/notas" className="hover:underline">Histórico</a>
          </>
        )}
        <button onClick={handleLogout} className="hover:underline">Sair</button>
      </div>
    </nav>
  );
}