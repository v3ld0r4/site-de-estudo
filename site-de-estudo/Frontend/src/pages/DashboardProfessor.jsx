import { useEffect, useState } from 'react';
import api from '../services/api';
import { useNavigate } from 'react-router-dom';
const navigate = useNavigate();

<button
  onClick={() => navigate('/professor/criar-aula')}
  className="mb-4 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
>
  + Nova Aula
</button>

export default function DashboardProfessor() {
  const [aulas, setAulas] = useState([]);

  useEffect(() => {
    const fetchAulas = async () => {
      try {
        const token = localStorage.getItem('token');
        const response = await api.get('/aulas', {
          headers: { Authorization: `Bearer ${token}` }
        });
        setAulas(response.data);
      } catch (err) {
        console.error('Erro ao carregar aulas:', err);
      }
    };

    fetchAulas();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-4">
      <h1 className="text-2xl font-bold mb-4">Minhas Aulas</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {aulas.map((aula) => (
          <div key={aula.id} className="bg-white p-4 rounded shadow hover:shadow-md transition">
            <h2 className="text-lg font-semibold">{aula.titulo}</h2>
            <p className="text-sm text-gray-600 mt-1">{aula.descricao}</p>
            <button className="mt-3 text-blue-600 hover:underline text-sm">Ver tarefas</button>
          </div>
        ))}
      </div>
    </div>
  );
}