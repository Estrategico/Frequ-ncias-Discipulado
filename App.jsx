import React, { useState, useEffect } from 'react';
// Aqui importaríamos a conexão com o banco

const App = () => {
  const [participantes, setParticipantes] = useState([]);
  const [frequencias, setFrequencias] = useState({}); // { id_participante: 'status' }
  const [novoNome, setNovoNome] = useState('');

  // Simulação de carregamento (na Sprint 6 faremos a ligação real com a API)
  const marcarStatus = (id, status) => {
    setFrequencias({ ...frequencias, [id]: status });
  };

  const adicionarNovo = () => {
    if (!novoNome) return;
    const novo = { id: Date.now(), nome: novoNome, novo: true };
    setParticipantes([...participantes, novo]);
    setFrequencias({ ...frequencias, [novo.id]: 'Novo' });
    setNovoNome('');
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 pb-24 font-sans">
      {/* Header */}
      <header className="mb-6 text-center">
        <h1 className="text-2xl font-bold text-blue-800">Chamada de Discipulado</h1>
        <p className="text-gray-500">{new Date().toLocaleDateString('pt-BR')}</p>
      </header>

      {/* Lista de Participantes */}
      <div className="space-y-3">
        {participantes.map((p) => (
          <div key={p.id} className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
            <p className="font-semibold text-gray-800 mb-3">{p.nome}</p>
            <div className="flex gap-2">
              <button 
                onClick={() => marcarStatus(p.id, 'Presente')}
                className={`flex-1 py-2 rounded-lg text-sm font-bold transition ${frequencias[p.id] === 'Presente' ? 'bg-green-500 text-white' : 'bg-gray-100 text-gray-600'}`}
              >
                P
              </button>
              <button 
                onClick={() => marcarStatus(p.id, 'Ausente')}
                className={`flex-1 py-2 rounded-lg text-sm font-bold transition ${frequencias[p.id] === 'Ausente' ? 'bg-red-500 text-white' : 'bg-gray-100 text-gray-600'}`}
              >
                A
              </button>
              <button 
                onClick={() => marcarStatus(p.id, 'Afastado-GOE')}
                className={`flex-1 py-2 rounded-lg text-xs font-bold transition ${frequencias[p.id] === 'Afastado-GOE' ? 'bg-yellow-600 text-white' : 'bg-gray-100 text-gray-600'}`}
              >
                GOE
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Input de Novo Participante */}
      <div className="mt-8 border-t pt-4">
        <div className="flex gap-2">
          <input 
            type="text" 
            placeholder="Nome do novo discípulo..." 
            className="flex-1 border p-3 rounded-lg outline-none focus:border-blue-500"
            value={novoNome}
            onChange={(e) => setNovoNome(e.target.value)}
          />
          <button onClick={adicionarNovo} className="bg-blue-600 text-white px-4 rounded-lg font-bold">+</button>
        </div>
      </div>

      {/* Botão de Salvar Fixo no Rodapé */}
      <footer className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t">
        <button className="w-full bg-green-600 hover:bg-green-700 text-white py-4 rounded-2xl font-bold text-lg shadow-lg transition-transform active:scale-95">
          SALVAR REGISTRO
        </button>
      </footer>
    </div>
  );
};

export default App;