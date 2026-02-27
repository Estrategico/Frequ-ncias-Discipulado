import React, { useState, useEffect } from 'react';
import { supabase } from './supabaseClient';

const Admin = () => {
  const [relatorio, setRelatorio] = useState([]);
  const [filtroData, setFiltroData] = useState(new Date().toISOString().split('T')[0]);

  useEffect(() => {
    fetchRelatorio();
  }, [filtroData]);

  async function fetchRelatorio() {
    const { data, error } = await supabase
      .from('frequencia')
      .select(`
        data,
        status,
        participantes ( nome )
      `)
      .eq('data', filtroData);

    if (!error) setRelatorio(data);
  }

  return (
    <div className="min-h-screen bg-gray-100 p-6 font-sans">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-2xl font-black text-gray-800 mb-6">Relatório de Frequência</h2>
        
        {/* Filtro por Data */}
        <div className="bg-white p-4 rounded-xl shadow-sm mb-6 flex items-center justify-between">
          <label className="font-bold text-gray-600">Ver sexta-feira:</label>
          <input 
            type="date" 
            className="border p-2 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
            value={filtroData}
            onChange={(e) => setFiltroData(e.target.value)}
          />
        </div>

        {/* Tabela de Resultados */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          <table className="w-full text-left">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="p-4 font-bold text-gray-600">Discípulo</th>
                <th className="p-4 font-bold text-gray-600 text-center">Status</th>
              </tr>
            </thead>
            <tbody>
              {relatorio.length > 0 ? relatorio.map((item, idx) => (
                <tr key={idx} className="border-b last:border-none">
                  <td className="p-4 text-gray-800 font-medium">{item.participantes?.nome}</td>
                  <td className="p-4 text-center">
                    <span className={`px-3 py-1 rounded-full text-xs font-black uppercase ${
                      item.status === 'Presente' ? 'bg-green-100 text-green-700' : 
                      item.status === 'Ausente' ? 'bg-red-100 text-red-700' : 
                      'bg-yellow-100 text-yellow-700'
                    }`}>
                      {item.status}
                    </span>
                  </td>
                </tr>
              )) : (
                <tr>
                  <td colSpan="2" className="p-10 text-center text-gray-400">Nenhum registro encontrado nesta data.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Admin;