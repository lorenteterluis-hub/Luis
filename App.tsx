
import React, { useState, useEffect } from 'react';
import { AppView, Parcela, Tratamiento, Riego, Cosecha, CampanaFinalizada } from './types';
import Dashboard from './components/Dashboard';
import ParcelaManager from './components/ParcelaManager';
import TratamientoLog from './components/TratamientoLog';
import RiegoLog from './components/RiegoLog';
import CosechaLog from './components/CosechaLog';
import HistoryView from './components/HistoryView';

const DEFAULT_PARCELAS: Parcela[] = [
  { id: 'p1', nombre: 'La Solana', cultivo: 'Olivar', superficie: 5.2 },
  { id: 'p2', nombre: 'El Barranco', cultivo: 'Almendros', superficie: 2.5 },
  { id: 'p3', nombre: 'Vega Baja', cultivo: 'Cereal', superficie: 12.0 },
];

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<AppView>(AppView.DASHBOARD);
  
  const [parcelas, setParcelas] = useState<Parcela[]>(() => {
    const saved = localStorage.getItem('agro_parcelas');
    if (saved) return JSON.parse(saved);
    return DEFAULT_PARCELAS;
  });

  const [tratamientos, setTratamientos] = useState<Tratamiento[]>(() => {
    const saved = localStorage.getItem('agro_tratamientos');
    return saved ? JSON.parse(saved) : [];
  });

  const [riegos, setRiegos] = useState<Riego[]>(() => {
    const saved = localStorage.getItem('agro_riegos');
    return saved ? JSON.parse(saved) : [];
  });

  const [cosechas, setCosechas] = useState<Cosecha[]>(() => {
    const saved = localStorage.getItem('agro_cosechas');
    return saved ? JSON.parse(saved) : [];
  });

  const [historial, setHistorial] = useState<CampanaFinalizada[]>(() => {
    const saved = localStorage.getItem('agro_historial');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('agro_parcelas', JSON.stringify(parcelas));
    localStorage.setItem('agro_tratamientos', JSON.stringify(tratamientos));
    localStorage.setItem('agro_riegos', JSON.stringify(riegos));
    localStorage.setItem('agro_cosechas', JSON.stringify(cosechas));
    localStorage.setItem('agro_historial', JSON.stringify(historial));
  }, [parcelas, tratamientos, riegos, cosechas, historial]);

  const finalizarCampana = (parcelaId: string) => {
    const parcelaObj = parcelas.find(p => p.id === parcelaId);
    if (!parcelaObj) return;

    const pTratamientos = tratamientos.filter(t => t.parcelaId === parcelaId);
    const pRiegos = riegos.filter(r => r.parcelaId === parcelaId);
    const pCosechas = cosechas.filter(c => c.parcelaId === parcelaId);
    const totalK = pCosechas.reduce((acc, curr) => acc + (curr.kilos || 0), 0);

    const nuevaCampana: CampanaFinalizada = {
      id: Math.random().toString(36).substr(2, 9),
      parcelaNombre: parcelaObj.nombre,
      cultivo: parcelaObj.cultivo,
      fechaCierre: new Date().toISOString().split('T')[0],
      totalKilos: totalK,
      tratamientos: pTratamientos,
      riegos: pRiegos,
      cosechas: pCosechas
    };

    setHistorial(prev => [nuevaCampana, ...prev]);
    setTratamientos(prev => prev.filter(t => t.parcelaId !== parcelaId));
    setRiegos(prev => prev.filter(r => r.parcelaId !== parcelaId));
    setCosechas(prev => prev.filter(c => c.parcelaId !== parcelaId));

    setTimeout(() => {
      setCurrentView(AppView.HISTORIAL);
    }, 100);
  };

  const navItems = [
    { id: AppView.DASHBOARD, label: 'Inicio', icon: '🏠' },
    { id: AppView.TRATAMIENTOS, label: 'Abonos', icon: '🧪' },
    { id: AppView.RIEGO, label: 'Riego', icon: '💧' },
    { id: AppView.COSECHA, label: 'Cosecha', icon: '🚜' },
    { id: AppView.HISTORIAL, label: 'Historial', icon: '📚' },
    { id: AppView.PARCELAS, label: 'Parcelas', icon: '🗺️' },
  ];

  return (
    <div className="flex h-screen bg-slate-50 text-slate-900 overflow-hidden font-sans flex-col md:flex-row">
      {/* SIDEBAR PARA ESCRITORIO */}
      <aside className="hidden md:flex w-64 bg-emerald-900 text-white flex-col shadow-2xl z-30">
        <div className="p-6 flex items-center gap-3 border-b border-emerald-800">
          <div className="w-10 h-10 rounded-xl bg-emerald-400 flex items-center justify-center font-bold text-emerald-900 shadow-inner">
            AL
          </div>
          <div className="flex flex-col">
            <span className="font-bold text-xl tracking-tight leading-none">AgroLorentes</span>
            <span className="text-[10px] text-emerald-300 font-medium uppercase tracking-widest mt-1">Luis Lorente</span>
          </div>
        </div>
        <nav className="flex-1 px-3 py-6 space-y-1">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setCurrentView(item.id)}
              className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-200 ${
                currentView === item.id ? 'bg-emerald-700 text-white shadow-lg' : 'text-emerald-100 hover:bg-emerald-800'
              }`}
            >
              <span className="text-xl">{item.icon}</span>
              <span className="font-medium">{item.label}</span>
            </button>
          ))}
        </nav>
      </aside>

      {/* HEADER PARA MÓVIL */}
      <header className="md:hidden bg-emerald-900 text-white p-4 flex justify-between items-center shadow-lg z-30">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-emerald-400 flex items-center justify-center font-bold text-emerald-900 text-sm">AL</div>
          <span className="font-bold tracking-tight">AgroLorentes</span>
        </div>
        <span className="bg-emerald-800 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest">
          {navItems.find(i => i.id === currentView)?.label}
        </span>
      </header>

      {/* CONTENIDO PRINCIPAL */}
      <main className="flex-1 overflow-auto bg-[#f4f7f5] pb-20 md:pb-0">
        <div className="h-full">
          {currentView === AppView.DASHBOARD && <Dashboard onViewChange={setCurrentView} onFinalizar={finalizarCampana} stats={{ parcelas, tratamientos, riegos, cosechas }} />}
          {currentView === AppView.PARCELAS && <ParcelaManager parcelas={parcelas} setParcelas={setParcelas} />}
          {currentView === AppView.TRATAMIENTOS && <TratamientoLog parcelas={parcelas} tratamientos={tratamientos} setTratamientos={setTratamientos} />}
          {currentView === AppView.RIEGO && <RiegoLog parcelas={parcelas} riegos={riegos} setRiegos={setRiegos} />}
          {currentView === AppView.COSECHA && <CosechaLog parcelas={parcelas} cosechas={cosechas} setCosechas={setCosechas} />}
          {currentView === AppView.HISTORIAL && <HistoryView historial={historial} />}
        </div>
      </main>

      {/* NAVEGACIÓN INFERIOR PARA MÓVIL */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 flex justify-around items-center h-16 px-2 z-40 pb-safe shadow-[0_-4px_10px_rgba(0,0,0,0.05)]">
        {navItems.slice(0, 5).map((item) => (
          <button
            key={item.id}
            onClick={() => setCurrentView(item.id)}
            className={`flex flex-col items-center justify-center flex-1 h-full gap-1 transition-all ${
              currentView === item.id ? 'text-emerald-600' : 'text-slate-400'
            }`}
          >
            <span className="text-xl">{item.icon}</span>
            <span className="text-[10px] font-bold uppercase tracking-tighter">{item.label}</span>
            {currentView === item.id && <div className="w-1 h-1 bg-emerald-600 rounded-full"></div>}
          </button>
        ))}
        {/* Botón extra para parcelas en móvil si cabe, o menú hamburguesa pequeño */}
        <button 
          onClick={() => setCurrentView(AppView.PARCELAS)}
          className={`flex flex-col items-center justify-center flex-1 h-full gap-1 ${currentView === AppView.PARCELAS ? 'text-emerald-600' : 'text-slate-400'}`}
        >
          <span className="text-xl">⚙️</span>
          <span className="text-[10px] font-bold uppercase tracking-tighter">Ajustes</span>
        </button>
      </nav>
    </div>
  );
};

export default App;
