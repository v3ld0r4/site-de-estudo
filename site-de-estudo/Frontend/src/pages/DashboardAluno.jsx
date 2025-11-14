import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import Navbar from '../components/Navbar';

export default function DashboardAluno() {
  const [tarefas, setTarefas] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchTarefas = async () => {
      const token = localStorage.getItem('token');
      try {
        const response = await api.get('/aluno/tarefas', {
          headers: { Authorization: `Bearer ${token}` }
        });
        setTarefas(response.data);
      } catch (err) {
        console.error('Erro ao carregar tarefas:', err);
      }
    };

    fetchTarefas();
  }, []);

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gray-100 p-4">
        <h1 className="text-2xl font-bold mb-4">Minhas Tarefas</h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {tarefas.map((tarefa) => (
            <div key={tarefa.id} className="bg-white p-4 rounded shadow">
              <h2 className="font-semibold">{tarefa.titulo}</h2>
              <p className="text-sm text-gray-600">Prazo: {tarefa.prazo}</p>
              <button
                onClick={() => navigate(`/aluno/tarefa/${tarefa.id}`)}
                className="mt-3 text-blue-600 hover:underline text-sm"
              >
                Responder
              </button>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}