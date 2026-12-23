import React, { useState, useEffect, useCallback } from 'react';
import {
  Upload,
  CheckCircle2,
  ArrowRight,
  BedDouble,
  CalendarDays,
  RotateCcw,
  AlertTriangle,
  Sparkles,
  FileCheck2
} from 'lucide-react';

// --- Dati di esempio (basati sul planning 24/06 - 10/07) ---
const SAMPLE_DATA = {
  periodStart: '2027-06-24',
  periodEnd: '2027-07-10',
  rooms: [
    { id: '10', type: 'DB/TW Large' },
    { id: '11', type: 'DB/TW Large' },
    { id: '20', type: 'DB/TW Large' },
    { id: '21', type: 'DB/TW Large' },
    { id: '22', type: 'DB/TW Large' },
    { id: '24', type: 'DB/TW Large' },
    { id: '12', type: 'DB/TW Std' },
    { id: '16', type: 'DB/TW Std' },
    { id: '17', type: 'DB/TW Std' },
    { id: '19', type: 'DB/TW Std' },
    { id: '23', type: 'DB/TW Std' },
    { id: '25', type: 'DB/TW Std' },
    { id: '14', type: 'DB/TW Deluxe' },
    { id: '18', type: 'DB/TW Deluxe' },
    { id: '26', type: 'DB/TW Deluxe' },
    { id: '15', type: 'DB/TW Super' }
  ],
  bookings: [
    { id: 'b1', guest: 'Deitch, Eti', room: '10', type: 'DB/TW Large', checkIn: '2027-06-24', checkOut: '2027-06-27' },
    { id: 'b2', guest: 'Dominczak, Michal', room: '10', type: 'DB/TW Large', checkIn: '2027-06-29', checkOut: '2027-07-05' },
    { id: 'b3', guest: 'Deitch, Eti', room: '11', type: 'DB/TW Large', checkIn: '2027-06-24', checkOut: '2027-06-27' },
    { id: 'b4', guest: 'PAPA, JAMES', room: '12', type: 'DB/TW Std', checkIn: '2027-06-24', checkOut: '2027-06-29' },
    { id: 'b5', guest: 'Tracey Beals', room: '14', type: 'DB/TW Deluxe', checkIn: '2027-06-24', checkOut: '2027-06-26' },
    { id: 'b6', guest: 'Dinis, Fernando', room: '14', type: 'DB/TW Deluxe', checkIn: '2027-06-28', checkOut: '2027-07-06' },
    { id: 'b7', guest: 'Jennifer Kazakis', room: '15', type: 'DB/TW Super', checkIn: '2027-06-24', checkOut: '2027-06-26' },
    { id: 'b8', guest: 'Zehnder, Rolf Heinrich', room: '15', type: 'DB/TW Super', checkIn: '2027-06-29', checkOut: '2027-07-01' },
    { id: 'b9', guest: 'Stefan Kremser', room: '15', type: 'DB/TW Super', checkIn: '2027-07-01', checkOut: '2027-07-04' },
    { id: 'b10', guest: 'Domingos, Theresa', room: '16', type: 'DB/TW Std', checkIn: '2027-06-24', checkOut: '2027-06-28' },
    { id: 'b11', guest: 'Bourdenet, Mathieu', room: '16', type: 'DB/TW Std', checkIn: '2027-06-28', checkOut: '2027-07-01' },
    { id: 'b12', guest: 'Lopez Martinez, Maria Luisa', room: '16', type: 'DB/TW Std', checkIn: '2027-07-04', checkOut: '2027-07-10' },
    { id: 'b13', guest: 'Steffi, Holzapfel', room: '17', type: 'DB/TW Std', checkIn: '2027-06-24', checkOut: '2027-06-27' },
    { id: 'b14', guest: 'Shearer, Ann', room: '17', type: 'DB/TW Std', checkIn: '2027-06-27', checkOut: '2027-06-30' },
    { id: 'b15', guest: 'Diridl, Elisabeth', room: '17', type: 'DB/TW Std', checkIn: '2027-06-30', checkOut: '2027-07-02' },
    { id: 'b16', guest: 'Bilbo, Erin', room: '17', type: 'DB/TW Std', checkIn: '2027-07-02', checkOut: '2027-07-05' },
    { id: 'b17', guest: 'Ryckewaert, Bart', room: '17', type: 'DB/TW Std', checkIn: '2027-07-08', checkOut: '2027-07-10' },
    { id: 'b18', guest: 'Nanette Rodriguez', room: '18', type: 'DB/TW Deluxe', checkIn: '2027-06-24', checkOut: '2027-06-26' },
    { id: 'b19', guest: 'Keul, Adriana', room: '18', type: 'DB/TW Deluxe', checkIn: '2027-07-01', checkOut: '2027-07-04' },
    { id: 'b20', guest: 'Hinderks, ...', room: '19', type: 'DB/TW Std', checkIn: '2027-06-28', checkOut: '2027-06-29' },
    { id: 'b21', guest: 'Arias, Guadalupe', room: '19', type: 'DB/TW Std', checkIn: '2027-07-08', checkOut: '2027-07-10' },
    { id: 'b22', guest: 'Dinis, Fernando', room: '21', type: 'DB/TW Large', checkIn: '2027-06-24', checkOut: '2027-06-25' },
    { id: 'b23', guest: 'Whitman, Kathryn', room: '21', type: 'DB/TW Large', checkIn: '2027-06-25', checkOut: '2027-06-28' },
    { id: 'b24', guest: 'Ramon Martinez', room: '21', type: 'DB/TW Large', checkIn: '2027-07-01', checkOut: '2027-07-04' },
    { id: 'b25', guest: 'GIESEKE, RONALD', room: '21', type: 'DB/TW Large', checkIn: '2027-07-05', checkOut: '2027-07-08' },
    { id: 'b26', guest: 'Gasper, Andrea', room: '23', type: 'DB/TW Std', checkIn: '2027-06-24', checkOut: '2027-06-27' },
    { id: 'b27', guest: 'van de Sluis, Abel', room: '23', type: 'DB/TW Std', checkIn: '2027-06-28', checkOut: '2027-07-01' },
    { id: 'b28', guest: 'Skavish, Dmitry', room: '23', type: 'DB/TW Std', checkIn: '2027-07-09', checkOut: '2027-07-10' },
    { id: 'b29', guest: 'Grave, Joaquim', room: '24', type: 'DB/TW Large', checkIn: '2027-06-24', checkOut: '2027-06-27' },
    { id: 'b30', guest: 'Horlbogen, Erica', room: '25', type: 'DB/TW Std', checkIn: '2027-06-25', checkOut: '2027-06-28' },
    { id: 'b31', guest: 'Libenzon, Leonid', room: '25', type: 'DB/TW Std', checkIn: '2027-07-09', checkOut: '2027-07-10' },
    { id: 'b32', guest: 'Vaz Homem, Cecília', room: '26', type: 'DB/TW Deluxe', checkIn: '2027-06-24', checkOut: '2027-06-30' }
  ]
};

// --- Utilità date ---
const overlaps = (a, b) => a.checkIn < b.checkOut && b.checkIn < a.checkOut;

const diffNights = (start, end) => {
  const s = new Date(start);
  const e = new Date(end);
  return Math.max(0, Math.round((e - s) / (1000 * 60 * 60 * 24)));
};

const formatDateShort = (iso) => {
  if (!iso) return '';
  const [, m, d] = iso.split('-');
  return `${d}/${m}`;
};

// --- Algoritmo di ottimizzazione + Sequenza sicura ---
function runOptimization(data) {
  const { rooms, bookings, periodStart, periodEnd } = data;
  const totalPeriodNights = diffNights(periodStart, periodEnd) || 16;

  const byType = {};
  rooms.forEach((r) => {
    if (!byType[r.type]) byType[r.type] = [];
    byType[r.type].push(r.id);
  });

  const targetByBookingId = {};
  const finalOccupancy = {};
  rooms.forEach((r) => (finalOccupancy[r.id] = []));

  Object.keys(byType).forEach((type) => {
    const roomIds = byType[type];
    const typeBookings = bookings
      .filter((b) => b.type === type)
      .sort((a, b) => a.checkIn.localeCompare(b.checkIn) || a.checkOut.localeCompare(b.checkOut));

    typeBookings.forEach((b) => {
      const chosen = roomIds.find(
        (rid) => !finalOccupancy[rid].some((other) => overlaps(other, b))
      );
      const finalRoom = chosen || b.room;
      finalOccupancy[finalRoom].push(b);
      targetByBookingId[b.id] = finalRoom;
    });
  });

  // Sequenza sicura di movimentazione (evita sovrapposizioni durante il lavoro in reception)
  const currentRoom = {};
  bookings.forEach((b) => (currentRoom[b.id] = b.room));
  const pending = bookings.filter((b) => currentRoom[b.id] !== targetByBookingId[b.id]);
  const steps = [];
  let tempCounter = 1;

  const isRoomFreeFor = (booking, roomId, ignoreId) =>
    !bookings.some(
      (other) =>
        other.id !== ignoreId &&
        currentRoom[other.id] === roomId &&
        overlaps(other, booking)
    );

  while (pending.length > 0) {
    const safeIdx = pending.findIndex((b) =>
      isRoomFreeFor(b, targetByBookingId[b.id], b.id)
    );

    if (safeIdx !== -1) {
      const b = pending.splice(safeIdx, 1)[0];
      steps.push({
        id: `step-${steps.length + 1}`,
        guest: b.guest,
        type: b.type,
        from: currentRoom[b.id],
        to: targetByBookingId[b.id],
        checkIn: b.checkIn,
        checkOut: b.checkOut,
        isTemp: false
      });
      currentRoom[b.id] = targetByBookingId[b.id];
    } else {
      const b = pending[0];
      const tempRoom = `UH Virtual (Temp #${tempCounter++})`;
      steps.push({
        id: `step-${steps.length + 1}`,
        guest: b.guest,
        type: b.type,
        from: currentRoom[b.id],
        to: tempRoom,
        checkIn: b.checkIn,
        checkOut: b.checkOut,
        isTemp: true
      });
      currentRoom[b.id] = tempRoom;
    }
  }

  // Calcolo report disponibilità guadagnata (buchi continui per camera)
  const completelyFreeRooms = [];
  const longBlocks = []; // >= 7 notti
  const mediumBlocks = []; // 4 - 6 notti

  rooms.forEach((r) => {
    const list = [...finalOccupancy[r.id]].sort((a, b) => a.checkIn.localeCompare(b.checkIn));
    if (list.length === 0) {
      completelyFreeRooms.push({
        room: r.id,
        type: r.type,
        start: periodStart,
        end: periodEnd,
        nights: totalPeriodNights
      });
      return;
    }

    let cursor = periodStart;
    list.forEach((b) => {
      if (b.checkIn > cursor) {
        const nights = diffNights(cursor, b.checkIn);
        const block = { room: r.id, type: r.type, start: cursor, end: b.checkIn, nights };
        if (nights >= 7) longBlocks.push(block);
        else if (nights >= 4) mediumBlocks.push(block);
      }
      if (b.checkOut > cursor) cursor = b.checkOut;
    });

    if (cursor < periodEnd) {
      const nights = diffNights(cursor, periodEnd);
      const block = { room: r.id, type: r.type, start: cursor, end: periodEnd, nights };
      if (nights >= 7) longBlocks.push(block);
      else if (nights >= 4) mediumBlocks.push(block);
    }
  });

  longBlocks.sort((a, b) => b.nights - a.nights);
  mediumBlocks.sort((a, b) => b.nights - a.nights);

  const totalLongNights =
    completelyFreeRooms.reduce((sum, x) => sum + x.nights, 0) +
    longBlocks.reduce((sum, x) => sum + x.nights, 0);

  return {
    steps,
    completelyFreeRooms,
    longBlocks,
    mediumBlocks,
    totalLongNights,
    totalPeriodNights
  };
}

export default function App() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState(null);
  const [completedSteps, setCompletedSteps] = useState({});

  const analyzeImage = useCallback(async (base64Image, mimeType = 'image/png') => {
    setLoading(true);
    setError('');
    setCompletedSteps({});

    try {
      const prompt = `Analisa esta imagem de um planning hoteleiro (PMS).
Extrai os quartos físicos visíveis (ignora linhas de "UH Virtuais") e todas as reservas visíveis dentro desses quartos.
Devolve APENAS JSON válido com esta estrutura exata:
{
  "periodStart": "2027-06-24",
  "periodEnd": "2027-07-10",
  "rooms": [{ "id": "10", "type": "DB/TW Large" }],
  "bookings": [{ "id": "b1", "guest": "Nome", "room": "10", "type": "DB/TW Large", "checkIn": "2027-06-24", "checkOut": "2027-06-27" }]
}
Regras:
- Mantém exatamente o nome do tipo de quarto (ex: "DB/TW Large", "DB/TW Std", "DB/TW Deluxe").
- Não incluas reservas bloqueadas que ocupam TODOS os quartos no final.`;

      const resp = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ base64Image, mimeType, prompt })
      });

      if (!resp.ok) {
        const errData = await resp.json().catch(() => ({}));
        throw new Error(errData.error || `Erro no servidor (${resp.status})`);
      }

      const parsed = await resp.json();

      if (!parsed.rooms?.length || !parsed.bookings?.length) {
        throw new Error('Não foi possível detetar quartos ou reservas no screenshot.');
      }

      setResult(runOptimization(parsed));
    } catch (err) {
      setError(err.message || 'Erro ao analisar o planning.');
    } finally {
      setLoading(false);
    }
  }, []);

  // Suporte Ctrl+V global
  useEffect(() => {
    const handlePaste = (e) => {
      const items = e.clipboardData?.items;
      if (!items) return;
      for (const item of items) {
        if (item.type.startsWith('image/')) {
          const blob = item.getAsFile();
          const reader = new FileReader();
          reader.onload = () => {
            const base64 = reader.result.split(',')[1];
            analyzeImage(base64, blob.type);
          };
          reader.readAsDataURL(blob);
          break;
        }
      }
    };
    window.addEventListener('paste', handlePaste);
    return () => window.removeEventListener('paste', handlePaste);
  }, [analyzeImage]);

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const base64 = reader.result.split(',')[1];
      analyzeImage(base64, file.type);
    };
    reader.readAsDataURL(file);
  };

  const loadSample = () => {
    setError('');
    setCompletedSteps({});
    setResult(runOptimization(SAMPLE_DATA));
  };

  const toggleStep = (id) => {
    setCompletedSteps((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const doneCount = result
    ? result.steps.filter((s) => completedSteps[s.id]).length
    : 0;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Header */}
      <header className="bg-slate-900 text-white border-b-2 border-blue-600 sticky top-0 z-20">
        <div className="max-w-6xl mx-auto px-5 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-lg font-semibold tracking-tight">
              Otimizador de Planning Hoteleiro
            </h1>
            <p className="text-xs text-slate-400">
              Sugestões seguras de movimentação &amp; relatório de disponibilidade
            </p>
          </div>
          {result && (
            <button
              onClick={() => {
                setResult(null);
                setCompletedSteps({});
              }}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-medium border border-slate-700 transition"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Novo Planning
            </button>
          )}
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-5 py-6 space-y-6">
        {/* Error Alert */}
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-800 rounded-xl p-4 flex items-center gap-3 text-sm">
            <AlertTriangle className="w-5 h-5 shrink-0 text-red-600" />
            <span>{error}</span>
          </div>
        )}

        {/* Upload Area */}
        {!result && (
          <div className="bg-white border-2 border-dashed border-slate-300 rounded-2xl p-10 text-center space-y-4">
            <div className="w-12 h-12 mx-auto rounded-full bg-blue-50 text-blue-600 flex items-center justify-center">
              <Upload className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-base font-semibold text-slate-900">
                Cole o screenshot do planning (Ctrl+V) ou carregue a imagem
              </h2>
              <p className="text-sm text-slate-500 mt-1">
                A app analisa as reservas e devolve apenas a sequência segura de alterações e a disponibilidade recuperada.
              </p>
            </div>
            <div className="flex flex-wrap justify-center gap-3 pt-2">
              <label className="cursor-pointer px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-lg transition">
                Selecionar Screenshot
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileUpload}
                  className="hidden"
                />
              </label>
              <button
                onClick={loadSample}
                className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-800 text-sm font-semibold rounded-lg transition flex items-center gap-2"
              >
                <Sparkles className="w-4 h-4 text-blue-600" />
                Carregar Dados de Exemplo
              </button>
            </div>
            {loading && (
              <p className="text-sm font-medium text-blue-600 animate-pulse pt-2">
                A analisar o planning e a calcular a ordem segura de movimentos...
              </p>
            )}
          </div>
        )}

        {/* Risultati: Checklist Movimentazione + Report Disponibilità */}
        {result && (
          <>
            {/* KPI Summary */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm flex items-center gap-4">
                <div className="p-3 rounded-lg bg-blue-50 text-blue-600">
                  <FileCheck2 className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-xs font-medium text-slate-500 uppercase">Movimentos</p>
                  <p className="text-2xl font-bold text-slate-900">
                    {doneCount}/{result.steps.length}
                  </p>
                </div>
              </div>
              <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm flex items-center gap-4">
                <div className="p-3 rounded-lg bg-emerald-50 text-emerald-600">
                  <BedDouble className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-xs font-medium text-slate-500 uppercase">Quartos Livres (Todo o Período)</p>
                  <p className="text-2xl font-bold text-slate-900">
                    {result.completelyFreeRooms.length}
                  </p>
                </div>
              </div>
              <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm flex items-center gap-4">
                <div className="p-3 rounded-lg bg-slate-100 text-slate-700">
                  <CalendarDays className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-xs font-medium text-slate-500 uppercase">Noites em Blocos Longos (≥7)</p>
                  <p className="text-2xl font-bold text-slate-900">
                    {result.totalLongNights}
                  </p>
                </div>
              </div>
            </div>

            {/* Two-Column Layout */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Ordem de Movimentação */}
              <section className="lg:col-span-7 bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
                <div className="px-5 py-4 bg-slate-900 text-white flex items-center justify-between">
                  <div>
                    <h2 className="text-sm font-semibold">Ordem de Movimentação</h2>
                    <p className="text-xs text-slate-400">
                      Siga a sequência abaixo para evitar sobreposições no PMS
                    </p>
                  </div>
                  <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-slate-800 border border-slate-700">
                    {result.steps.length} passos
                  </span>
                </div>

                <div className="p-4 space-y-2.5 max-h-[650px] overflow-y-auto">
                  {result.steps.length === 0 ? (
                    <div className="p-6 text-center text-sm text-emerald-700 bg-emerald-50 rounded-lg border border-emerald-200">
                      O planning já está otimizado! Não há movimentos necessários.
                    </div>
                  ) : (
                    result.steps.map((step, idx) => {
                      const checked = !!completedSteps[step.id];
                      return (
                        <label
                          key={step.id}
                          className={`flex items-start gap-3 p-3.5 rounded-lg border cursor-pointer transition select-none ${
                            checked
                              ? 'bg-slate-50 border-slate-200 opacity-60'
                              : step.isTemp
                              ? 'bg-amber-50 border-amber-300 border-l-4 border-l-amber-500'
                              : 'bg-white border-slate-200 border-l-4 border-l-blue-600 hover:bg-slate-50'
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggleStep(step.id)}
                            className="mt-1 h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                          />
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-0.5">
                              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                                Passo {idx + 1}
                              </span>
                              {step.isTemp && (
                                <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-amber-200 text-amber-900">
                                  Apoio Temp.
                                </span>
                              )}
                              <span className="text-[11px] text-slate-400 ml-auto">
                                {step.type}
                              </span>
                            </div>
                            <p
                              className={`text-sm font-semibold text-slate-900 ${
                                checked ? 'line-through' : ''
                              }`}
                            >
                              {step.guest}
                            </p>
                            <div className="flex items-center gap-1.5 text-sm font-medium text-slate-800 mt-1">
                              <span className="px-2 py-0.5 rounded bg-slate-100 border border-slate-200 text-xs">
                                {step.from}
                              </span>
                              <ArrowRight className="w-3.5 h-3.5 text-blue-600" />
                              <span
                                className={`px-2 py-0.5 rounded text-xs font-semibold ${
                                  step.isTemp
                                    ? 'bg-amber-100 border border-amber-300 text-amber-900'
                                    : 'bg-blue-50 border border-blue-200 text-blue-800'
                                }`}
                              >
                                {step.to}
                              </span>
                              <span className="text-xs text-slate-500 ml-2">
                                {formatDateShort(step.checkIn)} – {formatDateShort(step.checkOut)}
                              </span>
                            </div>
                          </div>
                          {checked && (
                            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-1" />
                          )}
                        </label>
                      );
                    })
                  )}
                </div>
              </section>

              {/* Relatório de Disponibilidade Ganha */}
              <section className="lg:col-span-5 bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
                <div className="px-5 py-4 bg-slate-900 text-white">
                  <h2 className="text-sm font-semibold">Relatório de Disponibilidade Ganha</h2>
                  <p className="text-xs text-slate-400">
                    Blocos contínuos libertados para venda direta
                  </p>
                </div>

                <div className="p-4 space-y-5">
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-700 mb-2">
                      Quartos Totalmente Livres ({result.completelyFreeRooms.length})
                    </h3>
                    {result.completelyFreeRooms.length === 0 ? (
                      <p className="text-xs text-slate-500">Nenhum quarto vazio todo o período.</p>
                    ) : (
                      <div className="space-y-2">
                        {result.completelyFreeRooms.map((item) => (
                          <div
                            key={item.room}
                            className="flex items-center justify-between p-3 rounded-lg bg-emerald-50 border border-emerald-200"
                          >
                            <div>
                              <p className="text-sm font-bold text-emerald-900">
                                Quarto {item.room}{' '}
                                <span className="font-normal text-xs text-emerald-700">
                                  ({item.type})
                                </span>
                              </p>
                              <p className="text-xs text-emerald-700">
                                {formatDateShort(item.start)} – {formatDateShort(item.end)}
                              </p>
                            </div>
                            <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-emerald-600 text-white">
                              {item.nights} noites
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-blue-700 mb-2">
                      Blocos Longos (≥ 7 noites consecutivas)
                    </h3>
                    <div className="space-y-2">
                      {result.longBlocks.map((item, i) => (
                        <div
                          key={`${item.room}-${i}`}
                          className="flex items-center justify-between p-2.5 rounded-lg bg-blue-50 border border-blue-200"
                        >
                          <div>
                            <p className="text-sm font-semibold text-slate-900">
                              Quarto {item.room}{' '}
                              <span className="font-normal text-xs text-slate-500">
                                ({item.type})
                              </span>
                            </p>
                            <p className="text-xs text-slate-600">
                              {formatDateShort(item.start)} – {formatDateShort(item.end)}
                            </p>
                          </div>
                          <span className="text-xs font-bold px-2 py-0.5 rounded bg-blue-600 text-white">
                            {item.nights} noites
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {result.mediumBlocks.length > 0 && (
                    <div>
                      <h3 className="text-xs font-bold uppercase tracking-wider text-slate-600 mb-2">
                        Outros Blocos Úteis (4–6 noites)
                      </h3>
                      <div className="space-y-1.5">
                        {result.mediumBlocks.map((item, i) => (
                          <div
                            key={`${item.room}-m-${i}`}
                            className="flex items-center justify-between px-3 py-2 rounded-lg bg-slate-50 border border-slate-200 text-xs"
                          >
                            <span className="font-semibold text-slate-800">
                              Quarto {item.room} ({item.type})
                            </span>
                            <span className="text-slate-500">
                              {formatDateShort(item.start)} – {formatDateShort(item.end)}
                            </span>
                            <span className="font-bold text-slate-900">
                              {item.nights} noites
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </section>
            </div>
          </>
        )}
      </main>
    </div>
  );
}
