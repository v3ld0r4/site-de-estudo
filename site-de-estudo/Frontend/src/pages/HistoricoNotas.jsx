import { useEffect, useState } from 'react';
import api from '../services/api';

export default function HistoricoNotas() {
  const [notas, setNotas] = useState([]);

  useEffect(() => {
    const fetchNotas = async () => {
      try {
        const token = localStorage.getItem('token');
        const response = await api.get('/aluno/notas', {
          headers: { Authorization: `Bearer ${token}` }
        });
        setNotas(response.data);
      } catch (err) {
        console.error('Erro ao carregar histórico de notas:', err);
      }
    };

    fetchNotas();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-4">
      <h1 className="text-2xl font-bold mb-4">Histórico de Notas</h1>
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white rounded shadow">
          <thead>
            <tr className="bg-blue-600 text-white">
              <th className="py-2 px-4 text-left">Tarefa</th>
              <th className="py-2 px-4 text-left">Nota</th>
              <th className="py-2 px-4 text-left">Autoanálise</th>
              <th className="py-2 px-4 text-left">Nota Auto</th>
            </tr>
          </thead>
          <tbody>
            {notas.map((item) => (
              <tr key={item.tarefa_id} className="border-t">
                <td className="py-2 px-4">{item.titulo}</td>
                <td className="py-2 px-4">{item.nota ?? '—'}</td>
                <td className="py-2 px-4">{item.reflexao ?? '—'}</td>
                <td className="py-2 px-4">{item.nota_auto ?? '—'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}