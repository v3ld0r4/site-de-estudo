import { useState } from 'react';
import api from '../services/api';
import { useParams, useNavigate } from 'react-router-dom';

export default function CriarTarefa() {
  const { aulaId } = useParams(); // ID da aula vindo da URL
  const [titulo, setTitulo] = useState('');
  const [tipo, setTipo] = useState('objetiva');
  const [prazo, setPrazo] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('token');
      await api.post('/tarefas/criar', {
        aula_id: aulaId,
        titulo,
        tipo,
        prazo
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      navigate(`/professor/aula/${aulaId}`); // volta para a aula
    } catch (err) {
      console.error('Erro ao criar tarefa:', err);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <form onSubmit={handleSubmit} className="bg-white p-6 rounded shadow-md w-full max-w-md">
        <h2 className="text-xl font-bold mb-4 text-center">Nova Tarefa</h2>
        <input
          type="text"
          placeholder="Título da tarefa"
          className="w-full p-2 border rounded mb-3"
          value={titulo}
          onChange={(e) => setTitulo(e.target.value)}
          required
        />
        <select
          className="w-full p-2 border rounded mb-3"
          value={tipo}
          onChange={(e) => setTipo(e.target.value)}
        >
          <option value="objetiva">Objetiva</option>
          <option value="dissertativa">Dissertativa</option>
        </select>
        <input
          type="date"
          className="w-full p-2 border rounded mb-4"
          value={prazo}
          onChange={(e) => setPrazo(e.target.value)}
          required
        />
        <button className="w-full bg-green-600 text-white p-2 rounded hover:bg-green-700">
          Criar Tarefa
        </button>
      </form>
    </div>
  );
}