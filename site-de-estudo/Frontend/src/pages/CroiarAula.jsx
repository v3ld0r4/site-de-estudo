import { useState } from 'react';
import api from '../services/api';
import { useNavigate } from 'react-router-dom';

export default function CriarAula() {
  const [titulo, setTitulo] = useState('');
  const [descricao, setDescricao] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('token');
      await api.post('/aulas/criar', { titulo, descricao }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      navigate('/professor'); // volta para dashboard
    } catch (err) {
      console.error('Erro ao criar aula:', err);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <form onSubmit={handleSubmit} className="bg-white p-6 rounded shadow-md w-full max-w-md">
        <h2 className="text-xl font-bold mb-4 text-center">Nova Aula</h2>
        <input
          type="text"
          placeholder="Título da aula"
          className="w-full p-2 border rounded mb-3"
          value={titulo}
          onChange={(e) => setTitulo(e.target.value)}
          required
        />
        <textarea
          placeholder="Descrição"
          className="w-full p-2 border rounded mb-4"
          value={descricao}
          onChange={(e) => setDescricao(e.target.value)}
        />
        <button className="w-full bg-green-600 text-white p-2 rounded hover:bg-green-700">
          Criar Aula
        </button>
      </form>
    </div>
  );
}