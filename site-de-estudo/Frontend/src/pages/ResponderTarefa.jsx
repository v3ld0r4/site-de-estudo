import { useState } from 'react';
import api from '../services/api';
import { useParams, useNavigate } from 'react-router-dom';

export default function ResponderTarefa() {
  const { tarefaId } = useParams();
  const [resposta, setResposta] = useState('');
  const [reflexao, setReflexao] = useState('');
  const [notaAuto, setNotaAuto] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem('token');

    try {
      await api.post(`/tarefas/responder/${tarefaId}`, { resposta }, {
        headers: { Authorization: `Bearer ${token}` }
      });

      await api.post(`/tarefas/autoanalise/${tarefaId}`, { reflexao, nota_auto: notaAuto }, {
        headers: { Authorization: `Bearer ${token}` }
      });

      navigate('/aluno'); // volta para dashboard do aluno
    } catch (err) {
      console.error('Erro ao enviar resposta:', err);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-4 flex items-center justify-center">
      <form onSubmit={handleSubmit} className="bg-white p-6 rounded shadow-md w-full max-w-lg">
        <h2 className="text-xl font-bold mb-4 text-center">Responder Tarefa</h2>

        <label className="block mb-2 font-semibold">Sua Resposta</label>
        <textarea
          className="w-full p-2 border rounded mb-4"
          value={resposta}
          onChange={(e) => setResposta(e.target.value)}
          required
        />

        <label className="block mb-2 font-semibold">Autoanálise</label>
        <textarea
          className="w-full p-2 border rounded mb-4"
          value={reflexao}
          onChange={(e) => setReflexao(e.target.value)}
          placeholder="Como você avalia seu esforço?"
        />

        <label className="block mb-2 font-semibold">Nota que você se dá (0 a 10)</label>
        <input
          type="number"
          min="0"
          max="10"
          className="w-full p-2 border rounded mb-4"
          value={notaAuto}
          onChange={(e) => setNotaAuto(e.target.value)}
        />

        <button className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700">
          Enviar
        </button>
      </form>
    </div>
  );
}