import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
  Upload,
  ClipboardPaste,
  Sparkles,
  Calendar,
  ArrowRight,
  Lock,
  Unlock,
  Plus,
  Trash2,
  LayoutGrid,
  ListChecks,
  RefreshCw,
  AlertCircle,
  BedDouble,
  TrendingUp,
  Image as ImageIcon,
  ChevronRight,
  Info,
  X,
  Settings,
  KeyRound,
  Percent,
  CheckCircle2,
  SlidersHorizontal
} from 'lucide-react';

// --- DADOS DE EXEMPLO (Estilo PMS Newhotel: 24 Jun - 10 Jul 2027) ---
const SAMPLE_DATA = {
  startDate: '2027-06-24',
  endDate: '2027-07-10',
  rooms: [
    { id: '10', name: '10 DB/TW Large', type: 'DB/TW Large' },
    { id: '11', name: '11 DB/TW Large', type: 'DB/TW Large' },
    { id: '20', name: '20 DB/TW Large', type: 'DB/TW Large' },
    { id: '21', name: '21 DB/TW Large', type: 'DB/TW Large' },
    { id: '22', name: '22 DB/TW Large', type: 'DB/TW Large' },
    { id: '24', name: '24 DB/TW Large', type: 'DB/TW Large' },
    { id: '12', name: '12 DB/TW Std', type: 'DB/TW Std' },
    { id: '16', name: '16 DB/TW Std', type: 'DB/TW Std' },
    { id: '17', name: '17 DB/TW Std', type: 'DB/TW Std' },
    { id: '19', name: '19 DB/TW Std', type: 'DB/TW Std' },
    { id: '23', name: '23 DB/TW Std', type: 'DB/TW Std' },
    { id: '25', name: '25 DB/TW Std', type: 'DB/TW Std' },
    { id: '14', name: '14 DB/TW Deluxe', type: 'DB/TW Deluxe' },
    { id: '18', name: '18 DB/TW Deluxe', type: 'DB/TW Deluxe' },
    { id: '26', name: '26 DB/TW Deluxe', type: 'DB/TW Deluxe' },
    { id: '15', name: '15 DB/TW Super', type: 'DB/TW Super' },
  ],
  bookings: [
    // DB/TW Large
    { id: 'b1', guest: 'Deitch, Eti (1)', roomId: '10', type: 'DB/TW Large', checkIn: '2027-06-24', checkOut: '2027-06-27', color: '#1e3a8a', locked: false },
    { id: 'b2', guest: 'Dominczak, Michal', roomId: '10', type: 'DB/TW Large', checkIn: '2027-06-29', checkOut: '2027-07-05', color: '#2563eb', locked: false },
    { id: 'b3', guest: 'Deitch, Eti (2)', roomId: '11', type: 'DB/TW Large', checkIn: '2027-06-24', checkOut: '2027-06-27', color: '#1e3a8a', locked: false },
    { id: 'b4', guest: 'Dinis, Fernando', roomId: '21', type: 'DB/TW Large', checkIn: '2027-06-24', checkOut: '2027-06-25', color: '#d97706', locked: false },
    { id: 'b5', guest: 'Whitman, Kathryn', roomId: '21', type: 'DB/TW Large', checkIn: '2027-06-25', checkOut: '2027-06-28', color: '#0f172a', locked: false },
    { id: 'b6', guest: 'Ramon Martinez', roomId: '21', type: 'DB/TW Large', checkIn: '2027-07-01', checkOut: '2027-07-04', color: '#2563eb', locked: false },
    { id: 'b7', guest: 'GIESEKE, RONALD', roomId: '21', type: 'DB/TW Large', checkIn: '2027-07-05', checkOut: '2027-07-08', color: '#ea580c', locked: false },
    { id: 'b8', guest: 'PAPA, JAMES', roomId: '22', type: 'DB/TW Large', checkIn: '2027-06-24', checkOut: '2027-06-29', color: '#1e293b', locked: false },
    { id: 'b9', guest: 'Grave, Joaquim', roomId: '24', type: 'DB/TW Large', checkIn: '2027-06-24', checkOut: '2027-06-27', color: '#d97706', locked: false },
    // DB/TW Std
    { id: 'b10', guest: 'PAPA, JAMES (Std)', roomId: '12', type: 'DB/TW Std', checkIn: '2027-06-24', checkOut: '2027-06-29', color: '#1e293b', locked: false },
    { id: 'b11', guest: 'Domingos, Theresa', roomId: '16', type: 'DB/TW Std', checkIn: '2027-06-24', checkOut: '2027-06-28', color: '#1e3a8a', locked: false },
    { id: 'b12', guest: 'Bourdenet, Mathieu', roomId: '16', type: 'DB/TW Std', checkIn: '2027-06-28', checkOut: '2027-07-01', color: '#1d4ed8', locked: false },
    { id: 'b13', guest: 'Lopez Martinez, M.', roomId: '16', type: 'DB/TW Std', checkIn: '2027-07-04', checkOut: '2027-07-10', color: '#2563eb', locked: false },
    { id: 'b14', guest: 'Steffi, Holzapfel', roomId: '17', type: 'DB/TW Std', checkIn: '2027-06-24', checkOut: '2027-06-27', color: '#1e3a8a', locked: false },
    { id: 'b15', guest: 'Shearer, Ann', roomId: '17', type: 'DB/TW Std', checkIn: '2027-06-27', checkOut: '2027-06-30', color: '#4f46e5', locked: false },
    { id: 'b16', guest: 'Diridl, Elisabeth', roomId: '17', type: 'DB/TW Std', checkIn: '2027-06-30', checkOut: '2027-07-02', color: '#1e3a8a', locked: false },
    { id: 'b17', guest: 'Bilbo, Erin', roomId: '17', type: 'DB/TW Std', checkIn: '2027-07-02', checkOut: '2027-07-05', color: '#0f172a', locked: false },
    { id: 'b18', guest: 'Ryckewaert, Bart', roomId: '17', type: 'DB/TW Std', checkIn: '2027-07-08', checkOut: '2027-07-10', color: '#2563eb', locked: false },
    { id: 'b19', guest: 'Hinderks, ...', roomId: '19', type: 'DB/TW Std', checkIn: '2027-06-28', checkOut: '2027-06-29', color: '#0d9488', locked: false },
    { id: 'b20', guest: 'Arias, Guadalupe', roomId: '19', type: 'DB/TW Std', checkIn: '2027-07-08', checkOut: '2027-07-10', color: '#d97706', locked: false },
    { id: 'b21', guest: 'Gasper, Andrea', roomId: '23', type: 'DB/TW Std', checkIn: '2027-06-24', checkOut: '2027-06-27', color: '#0f172a', locked: false },
    { id: 'b22', guest: 'van de Sluis, Abel', roomId: '23', type: 'DB/TW Std', checkIn: '2027-06-28', checkOut: '2027-07-01', color: '#d97706', locked: false },
    { id: 'b23', guest: 'Skavish, Dmitry', roomId: '23', type: 'DB/TW Std', checkIn: '2027-07-09', checkOut: '2027-07-10', color: '#1d4ed8', locked: false },
    { id: 'b24', guest: 'Horlbogen, Erica', roomId: '25', type: 'DB/TW Std', checkIn: '2027-06-25', checkOut: '2027-06-28', color: '#4f46e5', locked: false },
    { id: 'b25', guest: 'Libenzon, Leonid', roomId: '25', type: 'DB/TW Std', checkIn: '2027-07-09', checkOut: '2027-07-10', color: '#2563eb', locked: false },
    // DB/TW Deluxe
    { id: 'b26', guest: 'Tracey Beals', roomId: '14', type: 'DB/TW Deluxe', checkIn: '2027-06-24', checkOut: '2027-06-26', color: '#1e3a8a', locked: false },
    { id: 'b27', guest: 'Dinis, Fernando (Dlx)', roomId: '14', type: 'DB/TW Deluxe', checkIn: '2027-06-28', checkOut: '2027-07-06', color: '#d97706', locked: false },
    { id: 'b28', guest: 'Nanette Rodriguez', roomId: '18', type: 'DB/TW Deluxe', checkIn: '2027-06-24', checkOut: '2027-06-26', color: '#1d4ed8', locked: false },
    { id: 'b29', guest: 'Keul, Adriana', roomId: '18', type: 'DB/TW Deluxe', checkIn: '2027-07-01', checkOut: '2027-07-04', color: '#2563eb', locked: false },
    { id: 'b30', guest: 'Vaz Homem, Cecília', roomId: '26', type: 'DB/TW Deluxe', checkIn: '2027-06-24', checkOut: '2027-06-30', color: '#d97706', locked: false },
    // DB/TW Super
    { id: 'b31', guest: 'Jennifer Kazakis', roomId: '15', type: 'DB/TW Super', checkIn: '2027-06-24', checkOut: '2027-06-26', color: '#1e3a8a', locked: false },
    { id: 'b32', guest: 'Zehnder, Rolf', roomId: '15', type: 'DB/TW Super', checkIn: '2027-06-29', checkOut: '2027-07-01', color: '#ea580c', locked: true },
    { id: 'b33', guest: 'Stefan Kremser', roomId: '15', type: 'DB/TW Super', checkIn: '2027-07-01', checkOut: '2027-07-04', color: '#2563eb', locked: false },
  ]
};

// --- UTILITÁRIOS DE DATA (pt-PT) ---
function parseDate(str) {
  const [y, m, d] = str.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, d));
}

function formatDateISO(date) {
  return date.toISOString().split('T')[0];
}

function diffDays(startStr, endStr) {
  const ms = parseDate(endStr) - parseDate(startStr);
  return Math.round(ms / (1000 * 60 * 60 * 24));
}

function getDateArray(startStr, endStr) {
  const arr = [];
  let curr = parseDate(startStr);
  const end = parseDate(endStr);
  while (curr < end) {
    arr.push(formatDateISO(curr));
    curr.setUTCDate(curr.getUTCDate() + 1);
  }
  return arr;
}

function formatShortPT(dateStr) {
  if (!dateStr) return '-';
  const d = parseDate(dateStr);
  const days = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
  const months = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'];
  return `${days[d.getUTCDay()]}, ${d.getUTCDate()} ${months[d.getUTCMonth()]}`;
}

function formatDayNumPT(dateStr) {
  const d = parseDate(dateStr);
  const days = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
  return {
    dayName: days[d.getUTCDay()],
    dayNum: d.getUTCDate(),
    isWeekend: d.getUTCDay() === 0 || d.getUTCDay() === 6
  };
}

// --- ALGORITMO DETERMINÍSTICO DE OTIMIZAÇÃO (POR TIPOLOGIA) ---
function optimizeRoomAssignments(rooms, bookings, startDate, endDate) {
  const totalNights = diffDays(startDate, endDate);
  const roomBookingsMap = {};
  rooms.forEach(r => { roomBookingsMap[r.id] = []; });

  const optimizedBookings = [];
  const moves = [];
  const unplaced = [];

  const roomsByType = {};
  rooms.forEach(r => {
    if (!roomsByType[r.type]) roomsByType[r.type] = [];
    roomsByType[r.type].push(r);
  });

  const bookingsByType = {};
  bookings.forEach(b => {
    if (!bookingsByType[b.type]) bookingsByType[b.type] = [];
    bookingsByType[b.type].push(b);
  });

  const canFit = (existingList, checkIn, checkOut) => {
    return existingList.every(ex => ex.checkOut <= checkIn || checkOut <= ex.checkIn);
  };

  Object.keys(bookingsByType).forEach(type => {
    const typeRooms = roomsByType[type] || [];
    const typeBookings = bookingsByType[type] || [];

    // 1. Reservas bloqueadas ficam nos quartos originais
    const locked = typeBookings.filter(b => b.locked);
    const unlocked = typeBookings.filter(b => !b.locked);

    locked.forEach(b => {
      if (roomBookingsMap[b.roomId]) {
        roomBookingsMap[b.roomId].push(b);
        optimizedBookings.push({ ...b, originalRoomId: b.roomId });
      } else {
        unplaced.push(b);
      }
    });

    // 2. Ordenar por check-in mais cedo e depois por maior duração
    unlocked.sort((a, b) => {
      if (a.checkIn !== b.checkIn) return a.checkIn.localeCompare(b.checkIn);
      return diffDays(b.checkIn, b.checkOut) - diffDays(a.checkIn, a.checkOut);
    });

    // 3. First-fit / Minimal gap packing estritamente dentro da mesma tipologia
    unlocked.forEach(b => {
      const candidateRooms = typeRooms.filter(r => canFit(roomBookingsMap[r.id], b.checkIn, b.checkOut));

      if (candidateRooms.length === 0) {
        unplaced.push(b);
        optimizedBookings.push({ ...b, originalRoomId: b.roomId });
        return;
      }

      candidateRooms.sort((ra, rb) => {
        const listA = roomBookingsMap[ra.id];
        const listB = roomBookingsMap[rb.id];
        const hasBookingsA = listA.length > 0 ? 1 : 0;
        const hasBookingsB = listB.length > 0 ? 1 : 0;

        if (hasBookingsA !== hasBookingsB) return hasBookingsB - hasBookingsA;

        const lastEndA = listA.filter(x => x.checkOut <= b.checkIn).map(x => x.checkOut).sort().pop();
        const lastEndB = listB.filter(x => x.checkOut <= b.checkIn).map(x => x.checkOut).sort().pop();
        const gapA = lastEndA ? diffDays(lastEndA, b.checkIn) : 999;
        const gapB = lastEndB ? diffDays(lastEndB, b.checkIn) : 999;

        if (gapA !== gapB) return gapA - gapB;
        if (ra.id === b.roomId) return -1;
        if (rb.id === b.roomId) return 1;
        return 0;
      });

      const chosenRoom = candidateRooms[0];
      roomBookingsMap[chosenRoom.id].push(b);
      optimizedBookings.push({
        ...b,
        originalRoomId: b.roomId,
        roomId: chosenRoom.id
      });

      if (chosenRoom.id !== b.roomId) {
        const origRoom = rooms.find(r => r.id === b.roomId);
        moves.push({
          id: b.id,
          guest: b.guest,
          type: b.type,
          fromRoomId: b.roomId,
          fromRoomName: origRoom ? origRoom.name : b.roomId,
          toRoomId: chosenRoom.id,
          toRoomName: chosenRoom.name,
          checkIn: b.checkIn,
          checkOut: b.checkOut,
          nights: diffDays(b.checkIn, b.checkOut)
        });
      }
    });
  });

  // 4. Estatísticas de disponibilidade e taxa de compactação
  const computeStats = (roomList, bookingList) => {
    const blocks = [];
    let emptyRoomsCount = 0;
    let longBlockNights = 0;
    let totalFreeNights = 0;

    roomList.forEach(room => {
      const rBookings = bookingList
        .filter(b => b.roomId === room.id)
        .map(b => ({
          start: b.checkIn < startDate ? startDate : b.checkIn,
          end: b.checkOut > endDate ? endDate : b.checkOut
        }))
        .filter(b => b.start < b.end)
        .sort((a, b) => a.start.localeCompare(b.start));

      if (rBookings.length === 0) {
        emptyRoomsCount++;
        totalFreeNights += totalNights;
        blocks.push({
          roomId: room.id,
          roomName: room.name,
          type: room.type,
          start: startDate,
          end: endDate,
          nights: totalNights,
          isFullEmpty: true
        });
        if (totalNights >= 7) longBlockNights += totalNights;
        return;
      }

      let cursor = startDate;
      rBookings.forEach(b => {
        if (cursor < b.start) {
          const n = diffDays(cursor, b.start);
          totalFreeNights += n;
          if (n >= 3) {
            blocks.push({ roomId: room.id, roomName: room.name, type: room.type, start: cursor, end: b.start, nights: n, isFullEmpty: false });
          }
          if (n >= 7) longBlockNights += n;
        }
        if (b.end > cursor) cursor = b.end;
      });
      if (cursor < endDate) {
        const n = diffDays(cursor, endDate);
        totalFreeNights += n;
        if (n >= 3) {
          blocks.push({ roomId: room.id, roomName: room.name, type: room.type, start: cursor, end: endDate, nights: n, isFullEmpty: false });
        }
        if (n >= 7) longBlockNights += n;
      }
    });

    const compactionRate = totalFreeNights > 0 ? Math.round((longBlockNights / totalFreeNights) * 100) : 0;
    blocks.sort((a, b) => b.nights - a.nights);
    return { blocks, emptyRoomsCount, longBlockNights, totalFreeNights, compactionRate };
  };

  const originalStats = computeStats(rooms, bookings);
  const optimizedStats = computeStats(rooms, optimizedBookings);

  return {
    optimizedBookings,
    moves,
    unplaced,
    originalStats,
    optimizedStats
  };
}

// --- LEITURA SEGURA DA VARIÁVEL DE AMBIENTE VERCEL ---
function getEnvApiKey() {
  try {
    if (typeof import.meta !== 'undefined' && import.meta.env && import.meta.env.VITE_GEMINI_API_KEY) {
      return import.meta.env.VITE_GEMINI_API_KEY;
    }
  } catch {
    // Fallback silencioso
  }
  return '';
}

async function fetchWithRetry(url, options, maxRetries = 3) {
  let delay = 1000;
  for (let i = 0; i <= maxRetries; i++) {
    try {
      const res = await fetch(url, options);
      if (res.ok) return await res.json();
      if (i === maxRetries) throw new Error(`Erro da API (${res.status})`);
    } catch (err) {
      if (i === maxRetries) throw err;
    }
    await new Promise(r => setTimeout(r, delay));
    delay *= 2;
  }
}

export default function App() {
  const [imagePreview, setImagePreview] = useState(null);
  const [imageBase64, setImageBase64] = useState(null);
  const [imageMime, setImageMime] = useState('image/png');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [error, setError] = useState(null);
  const [pasteNotice, setPasteNotice] = useState(false);

  // Definições / API Key
  const [showSettingsModal, setShowSettingsModal] = useState(false);
  const [customApiKey, setCustomApiKey] = useState(() => {
    try {
      return localStorage.getItem('gemini_api_key_override') || '';
    } catch {
      return '';
    }
  });
  const [apiKeyDraft, setApiKeyDraft] = useState(customApiKey);
  const envApiKey = getEnvApiKey();
  const activeApiKey = customApiKey || envApiKey;

  const [startDate, setStartDate] = useState(SAMPLE_DATA.startDate);
  const [endDate, setEndDate] = useState(SAMPLE_DATA.endDate);
  const [rooms, setRooms] = useState([]);
  const [bookings, setBookings] = useState([]);

  const [activeTab, setActiveTab] = useState('input'); // 'input' | 'review' | 'optimized'
  const [chartView, setChartView] = useState('optimized'); // 'original' | 'optimized'
  const [checkedMoves, setCheckedMoves] = useState({});
  const [newBookingForm, setNewBookingForm] = useState({
    guest: '',
    roomId: '',
    checkIn: '',
    checkOut: '',
    color: '#2563eb'
  });

  const fileInputRef = useRef(null);

  // Colar captura de ecrã com Ctrl+V / Cmd+V
  useEffect(() => {
    const handlePaste = (e) => {
      const items = e.clipboardData?.items;
      if (!items) return;
      for (let i = 0; i < items.length; i++) {
        if (items[i].type.indexOf('image') !== -1) {
          const blob = items[i].getAsFile();
          processImageFile(blob);
          setPasteNotice(true);
          setTimeout(() => setPasteNotice(false), 3000);
          setActiveTab('input');
          break;
        }
      }
    };
    window.addEventListener('paste', handlePaste);
    return () => window.removeEventListener('paste', handlePaste);
  }, []);

  const processImageFile = (file) => {
    if (!file) return;
    setError(null);
    setImageMime(file.type || 'image/png');
    const reader = new FileReader();
    reader.onload = (ev) => {
      const dataUrl = ev.target.result;
      setImagePreview(dataUrl);
      const base64 = dataUrl.split(',')[1];
      setImageBase64(base64);
    };
    reader.readAsDataURL(file);
  };

  const handleSaveApiKey = (e) => {
    e.preventDefault();
    const cleaned = apiKeyDraft.trim();
    setCustomApiKey(cleaned);
    try {
      if (cleaned) localStorage.setItem('gemini_api_key_override', cleaned);
      else localStorage.removeItem('gemini_api_key_override');
    } catch {
      // Ignorar erro de storage
    }
    setShowSettingsModal(false);
  };

  const handleLoadSampleData = () => {
    setError(null);
    setStartDate(SAMPLE_DATA.startDate);
    setEndDate(SAMPLE_DATA.endDate);
    setRooms(SAMPLE_DATA.rooms);
    setBookings(SAMPLE_DATA.bookings);
    setCheckedMoves({});
    setActiveTab('optimized');
  };

  // Extração via Gemini Vision API
  const handleAnalyzeScreenshot = async () => {
    if (!imageBase64) return;
    setIsAnalyzing(true);
    setError(null);

    try {
      const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key=${activeApiKey}`;

      const prompt = `És um assistente especialista na leitura de plannings de reservas hoteleiras (PMS como Newhotel, Opera, Protel).
Analisa esta captura de ecrã do planning e extrai TODOS os quartos e TODAS as reservas visíveis em JSON rigoroso.
Regras:
- Extrai startDate e endDate no formato YYYY-MM-DD (se o ano não for visível, assume 2027).
- Para cada quarto: id (número/código curto ex. "10"), name (nome completo ex. "10 DB/TW Large"), type (tipologia ex. "DB/TW Large", "DB/TW Std", "DB/TW Deluxe", "DB/TW Super").
- Para cada reserva: id único, guest (nome do hóspede), roomId (id do quarto correspondente), type (tipologia do quarto), checkIn (YYYY-MM-DD), checkOut (YYYY-MM-DD, dia de saída exclusivo), color (cor hexadecimal aproximada da barra), locked (true se for um bloco de grupo fixo que ocupa todos os quartos como "Benassai" ou "Abreu Events", senão false).`;

      const payload = {
        contents: [
          {
            role: 'user',
            parts: [
              { text: prompt },
              {
                inlineData: {
                  mimeType: imageMime,
                  data: imageBase64
                }
              }
            ]
          }
        ],
        generationConfig: {
          responseMimeType: 'application/json',
          responseSchema: {
            type: 'OBJECT',
            properties: {
              startDate: { type: 'STRING' },
              endDate: { type: 'STRING' },
              rooms: {
                type: 'ARRAY',
                items: {
                  type: 'OBJECT',
                  properties: {
                    id: { type: 'STRING' },
                    name: { type: 'STRING' },
                    type: { type: 'STRING' }
                  },
                  required: ['id', 'name', 'type']
                }
              },
              bookings: {
                type: 'ARRAY',
                items: {
                  type: 'OBJECT',
                  properties: {
                    id: { type: 'STRING' },
                    guest: { type: 'STRING' },
                    roomId: { type: 'STRING' },
                    type: { type: 'STRING' },
                    checkIn: { type: 'STRING' },
                    checkOut: { type: 'STRING' },
                    color: { type: 'STRING' },
                    locked: { type: 'BOOLEAN' }
                  },
                  required: ['id', 'guest', 'roomId', 'type', 'checkIn', 'checkOut', 'color', 'locked']
                }
              }
            },
            required: ['startDate', 'endDate', 'rooms', 'bookings']
          }
        }
      };

      const result = await fetchWithRetry(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      const text = result?.candidates?.[0]?.content?.parts?.[0]?.text;
      if (!text) throw new Error('Resposta da IA inválida ou vazia.');
      const parsed = JSON.parse(text);

      setStartDate(parsed.startDate);
      setEndDate(parsed.endDate);
      setRooms(parsed.rooms || []);
      setBookings(parsed.bookings || []);
      setCheckedMoves({});
      setActiveTab('review');
    } catch (err) {
      setError(`Não foi possível analisar a captura de ecrã: ${err.message}. Verifique a chave da API Gemini nas Definições ou teste com "Carregar Dados de Exemplo".`);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const optimizationResult = useMemo(() => {
    if (rooms.length === 0) return null;
    return optimizeRoomAssignments(rooms, bookings, startDate, endDate);
  }, [rooms, bookings, startDate, endDate]);

  const dateCols = useMemo(() => {
    if (!startDate || !endDate) return [];
    return getDateArray(startDate, endDate);
  }, [startDate, endDate]);

  const toggleBookingLock = (id) => {
    setBookings(prev => prev.map(b => b.id === id ? { ...b, locked: !b.locked } : b));
  };

  const deleteBooking = (id) => {
    setBookings(prev => prev.filter(b => b.id !== id));
  };

  const updateBookingField = (id, field, value) => {
    setBookings(prev => prev.map(b => {
      if (b.id !== id) return b;
      if (field === 'roomId') {
        const targetRoom = rooms.find(r => r.id === value);
        return { ...b, roomId: value, type: targetRoom ? targetRoom.type : b.type };
      }
      return { ...b, [field]: value };
    }));
  };

  const handleAddBooking = (e) => {
    e.preventDefault();
    if (!newBookingForm.guest || !newBookingForm.roomId || !newBookingForm.checkIn || !newBookingForm.checkOut) return;
    const room = rooms.find(r => r.id === newBookingForm.roomId);
    if (!room) return;
    const newItem = {
      id: `manual-${Date.now()}`,
      guest: newBookingForm.guest,
      roomId: room.id,
      type: room.type,
      checkIn: newBookingForm.checkIn,
      checkOut: newBookingForm.checkOut,
      color: newBookingForm.color,
      locked: false
    };
    setBookings(prev => [...prev, newItem]);
    setNewBookingForm({ guest: '', roomId: '', checkIn: '', checkOut: '', color: '#2563eb' });
  };

  const toggleMoveChecked = (id) => {
    setCheckedMoves(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const activeBookingsForChart = chartView === 'original' ? bookings : (optimizationResult?.optimizedBookings || []);

  const groupedRooms = useMemo(() => {
    const groups = {};
    rooms.forEach(r => {
      if (!groups[r.type]) groups[r.type] = [];
      groups[r.type].push(r);
    });
    return groups;
  }, [rooms]);

  const completedMovesCount = Object.values(checkedMoves).filter(Boolean).length;

  return (
    <div className="min-h-screen bg-[#f8fafc] text-[#0f172a] font-sans antialiased">
      {/* Barra de Navegação Superior Corporativa */}
      <header className="bg-[#0f172a] text-white border-b border-slate-800 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-[#2563eb] text-white flex items-center justify-center shadow-sm">
              <BedDouble className="w-5 h-5" />
            </div>
            <div className="leading-tight">
              <h1 className="text-base sm:text-lg font-semibold tracking-tight text-white">
                Otimizador de Planning Hoteleiro
              </h1>
              <p className="text-[11px] text-slate-400 hidden sm:block">
                Gestão inteligente de disponibilidade • Tipologias 100% preservadas
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <nav className="hidden md:flex bg-[#1e293b] p-1 rounded-lg border border-slate-700/80">
              <button
                onClick={() => setActiveTab('input')}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition cursor-pointer ${
                  activeTab === 'input' ? 'bg-[#2563eb] text-white shadow-sm' : 'text-slate-300 hover:text-white'
                }`}
              >
                1. Captura
              </button>
              <button
                onClick={() => setActiveTab('review')}
                disabled={rooms.length === 0}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition cursor-pointer disabled:opacity-40 ${
                  activeTab === 'review' ? 'bg-[#2563eb] text-white shadow-sm' : 'text-slate-300 hover:text-white'
                }`}
              >
                2. Revisão ({bookings.length})
              </button>
              <button
                onClick={() => setActiveTab('optimized')}
                disabled={rooms.length === 0}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition cursor-pointer disabled:opacity-40 ${
                  activeTab === 'optimized' ? 'bg-[#2563eb] text-white shadow-sm' : 'text-slate-300 hover:text-white'
                }`}
              >
                3. Otimização
              </button>
            </nav>

            <button
              onClick={handleLoadSampleData}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-[#1e293b] text-slate-200 hover:bg-slate-700 border border-slate-700 transition cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 text-blue-400" />
              Carregar Dados de Exemplo
            </button>

            <button
              onClick={() => {
                setApiKeyDraft(customApiKey);
                setShowSettingsModal(true);
              }}
              title="Definições e Chave API"
              className="p-2 rounded-lg bg-[#1e293b] hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700 transition cursor-pointer relative"
            >
              <Settings className="w-4 h-4" />
              {activeApiKey && (
                <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-emerald-400" />
              )}
            </button>
          </div>
        </div>

        {/* Navegação móvel compacta */}
        <div className="md:hidden px-4 pb-2.5 flex items-center gap-2 overflow-x-auto border-t border-slate-800/80 pt-2">
          <button
            onClick={() => setActiveTab('input')}
            className={`px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap ${
              activeTab === 'input' ? 'bg-[#2563eb] text-white' : 'bg-[#1e293b] text-slate-300'
            }`}
          >
            1. Captura
          </button>
          <button
            onClick={() => setActiveTab('review')}
            disabled={rooms.length === 0}
            className={`px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap disabled:opacity-40 ${
              activeTab === 'review' ? 'bg-[#2563eb] text-white' : 'bg-[#1e293b] text-slate-300'
            }`}
          >
            2. Revisão ({bookings.length})
          </button>
          <button
            onClick={() => setActiveTab('optimized')}
            disabled={rooms.length === 0}
            className={`px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap disabled:opacity-40 ${
              activeTab === 'optimized' ? 'bg-[#2563eb] text-white' : 'bg-[#1e293b] text-slate-300'
            }`}
          >
            3. Otimização
          </button>
        </div>
      </header>

      {/* Notificação de colar */}
      {pasteNotice && (
        <div className="fixed bottom-5 right-5 z-50 bg-[#0f172a] text-white px-4 py-3 rounded-xl shadow-xl border border-slate-700 flex items-center gap-2.5 text-sm">
          <ClipboardPaste className="w-4 h-4 text-emerald-400" />
          Captura de ecrã colada da área de transferência.
        </div>
      )}

      {/* Modal de Definições (API Key Vercel / Local) */}
      {showSettingsModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-[#e2e8f0] shadow-2xl max-w-md w-full overflow-hidden">
            <div className="px-6 py-4 border-b border-[#e2e8f0] flex items-center justify-between bg-slate-50">
              <div className="flex items-center gap-2">
                <KeyRound className="w-4 h-4 text-[#2563eb]" />
                <h2 className="text-sm font-semibold text-[#0f172a]">Definições da API Gemini</h2>
              </div>
              <button
                onClick={() => setShowSettingsModal(false)}
                className="text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <form onSubmit={handleSaveApiKey} className="p-6 space-y-4">
              <div className="rounded-lg bg-slate-50 border border-[#e2e8f0] p-3.5 text-xs text-slate-600 space-y-1.5">
                <p className="font-semibold text-[#0f172a]">Configuração no Vercel (Produção)</p>
                <p>
                  No painel do seu projeto no <strong>Vercel</strong>, adicione a variável de ambiente:
                </p>
                <code className="block bg-[#0f172a] text-blue-300 px-2.5 py-1.5 rounded font-mono text-[11px]">
                  VITE_GEMINI_API_KEY=a_sua_chave_aqui
                </code>
                <p className="text-[11px] text-slate-500">
                  Estado atual: {envApiKey ? (
                    <span className="text-emerald-600 font-semibold">Variável detetada</span>
                  ) : (
                    <span className="text-amber-600 font-semibold">Não detetada no ambiente</span>
                  )}
                </p>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1.5">
                  Chave API opcional (apenas para testes locais)
                </label>
                <input
                  type="password"
                  value={apiKeyDraft}
                  onChange={(e) => setApiKeyDraft(e.target.value)}
                  placeholder="AIzaSy..."
                  className="w-full px-3 py-2 text-sm border border-[#e2e8f0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2563eb]"
                />
                <p className="text-[11px] text-slate-400 mt-1">
                  Guardada apenas no navegador (localStorage). Tem prioridade sobre a variável de ambiente.
                </p>
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowSettingsModal(false)}
                  className="px-4 py-2 rounded-lg text-xs font-medium text-slate-600 hover:bg-slate-100 cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg text-xs font-semibold bg-[#2563eb] hover:bg-blue-700 text-white shadow-sm cursor-pointer"
                >
                  Guardar Definições
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {error && (
          <div className="mb-6 bg-red-50 border border-red-200 text-red-800 rounded-xl p-4 flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
            <div className="text-sm flex-1">{error}</div>
            <button onClick={() => setError(null)} className="text-red-500 hover:text-red-700 cursor-pointer">
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* TAB 1: CAPTURA DE ECRÃ */}
        {activeTab === 'input' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 space-y-6">
              <div
                onClick={() => fileInputRef.current?.click()}
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => {
                  e.preventDefault();
                  const file = e.dataTransfer.files?.[0];
                  if (file) processImageFile(file);
                }}
                className="bg-white border-2 border-dashed border-slate-300 hover:border-[#2563eb] rounded-2xl p-8 sm:p-12 text-center transition cursor-pointer shadow-sm group"
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => processImageFile(e.target.files?.[0])}
                />
                <div className="w-14 h-14 rounded-xl bg-slate-100 group-hover:bg-blue-50 text-[#1e293b] group-hover:text-[#2563eb] mx-auto flex items-center justify-center mb-4 transition">
                  <Upload className="w-7 h-7" />
                </div>
                <h2 className="text-lg font-semibold text-[#0f172a] mb-1">
                  Carregue ou cole a captura de ecrã do planning
                </h2>
                <p className="text-sm text-slate-500 mb-5 max-w-md mx-auto">
                  Arraste uma imagem para aqui, clique para procurar no computador, ou prima
                  <kbd className="mx-1.5 px-2 py-0.5 bg-slate-100 border border-slate-300 rounded text-xs font-mono text-slate-700">Ctrl+V</kbd>
                  / <kbd className="mx-1 px-2 py-0.5 bg-slate-100 border border-slate-300 rounded text-xs font-mono text-slate-700">Cmd+V</kbd>.
                </p>
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#2563eb] bg-blue-50 border border-blue-100 px-3 py-1 rounded-full">
                  <ClipboardPaste className="w-3.5 h-3.5" />
                  Colagem rápida da área de transferência ativa
                </span>
              </div>

              {imagePreview && (
                <div className="bg-white rounded-2xl border border-[#e2e8f0] shadow-sm overflow-hidden">
                  <div className="px-4 py-3 border-b border-[#e2e8f0] flex items-center justify-between bg-slate-50">
                    <span className="text-xs font-semibold text-slate-700 flex items-center gap-2">
                      <ImageIcon className="w-4 h-4 text-slate-500" />
                      Pré-visualização da Captura
                    </span>
                    <button
                      onClick={() => { setImagePreview(null); setImageBase64(null); }}
                      className="text-xs text-slate-500 hover:text-red-600 cursor-pointer"
                    >
                      Remover
                    </button>
                  </div>
                  <div className="p-4 bg-slate-50/70">
                    <img
                      src={imagePreview}
                      alt="Pré-visualização do Planning"
                      className="w-full h-auto rounded-lg border border-[#e2e8f0] shadow-sm"
                    />
                  </div>
                  <div className="p-4 border-t border-[#e2e8f0] bg-white flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <p className="text-xs text-slate-500">
                      A IA Gemini irá extrair quartos, tipologias, hóspedes e datas para revisão.
                    </p>
                    <button
                      onClick={handleAnalyzeScreenshot}
                      disabled={isAnalyzing}
                      className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#2563eb] hover:bg-blue-700 text-white font-medium text-sm shadow-sm transition cursor-pointer disabled:opacity-60"
                    >
                      {isAnalyzing ? (
                        <>
                          <RefreshCw className="w-4 h-4 animate-spin" />
                          A analisar com IA...
                        </>
                      ) : (
                        <>
                          <Sparkles className="w-4 h-4" />
                          Extrair Dados com IA
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Painel lateral de fluxo */}
            <div className="lg:col-span-5 space-y-4">
              <div className="bg-white rounded-2xl border border-[#e2e8f0] p-6 shadow-sm">
                <h3 className="text-sm font-semibold text-[#0f172a] uppercase tracking-wider mb-5 flex items-center gap-2">
                  <Info className="w-4 h-4 text-[#2563eb]" />
                  Fluxo de Otimização
                </h3>
                <ol className="space-y-5 text-sm text-slate-600">
                  <li className="flex gap-3.5">
                    <span className="w-6 h-6 rounded-full bg-[#0f172a] text-white font-semibold text-xs flex items-center justify-center shrink-0 mt-0.5">1</span>
                    <div>
                      <strong className="text-[#0f172a] block">Capturar ecrã do PMS</strong>
                      Faça print do mapa de reservas (Newhotel, Opera, etc.) e prima <code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded border border-slate-200">Ctrl+V</code>.
                    </div>
                  </li>
                  <li className="flex gap-3.5">
                    <span className="w-6 h-6 rounded-full bg-[#0f172a] text-white font-semibold text-xs flex items-center justify-center shrink-0 mt-0.5">2</span>
                    <div>
                      <strong className="text-[#0f172a] block">Revisão & Bloqueios</strong>
                      Confirme ou edite as reservas extraídas e bloqueie com cadeado quartos fixos ou grupos.
                    </div>
                  </li>
                  <li className="flex gap-3.5">
                    <span className="w-6 h-6 rounded-full bg-[#2563eb] text-white font-semibold text-xs flex items-center justify-center shrink-0 mt-0.5">3</span>
                    <div>
                      <strong className="text-[#0f172a] block">Compactação Determinística</strong>
                      O algoritmo agrupa estadias consecutivas na <strong>mesma categoria</strong> para libertar quartos inteiros e blocos longos.
                    </div>
                  </li>
                </ol>
                <div className="mt-6 pt-5 border-t border-[#e2e8f0]">
                  <button
                    onClick={handleLoadSampleData}
                    className="w-full py-2.5 px-4 rounded-lg bg-[#0f172a] hover:bg-[#1e293b] text-white text-sm font-medium flex items-center justify-center gap-2 transition cursor-pointer"
                  >
                    Carregar Dados de Exemplo (24 Jun – 10 Jul)
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: REVISÃO EDITÁVEL */}
        {activeTab === 'review' && (
          <div className="space-y-6">
            <div className="bg-white rounded-2xl border border-[#e2e8f0] shadow-sm p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-lg font-semibold text-[#0f172a]">Revisão de Reservas Extraídas</h2>
                <p className="text-sm text-slate-500">
                  Período: <strong className="text-slate-700">{formatShortPT(startDate)}</strong> – <strong className="text-slate-700">{formatShortPT(endDate)}</strong> • {rooms.length} quartos • {bookings.length} reservas
                </p>
              </div>
              <button
                onClick={() => setActiveTab('optimized')}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#2563eb] hover:bg-blue-700 text-white text-sm font-semibold shadow-sm transition cursor-pointer"
              >
                Executar Otimização
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* Adicionar nova reserva manualmente */}
            <form onSubmit={handleAddBooking} className="bg-white rounded-2xl border border-[#e2e8f0] p-4 shadow-sm grid grid-cols-1 sm:grid-cols-6 gap-3 items-end">
              <div className="sm:col-span-2">
                <label className="block text-xs font-medium text-slate-600 mb-1">Nome do Hóspede</label>
                <input
                  type="text"
                  placeholder="Ex. Silva, João"
                  value={newBookingForm.guest}
                  onChange={(e) => setNewBookingForm({ ...newBookingForm, guest: e.target.value })}
                  className="w-full px-3 py-2 text-sm border border-[#e2e8f0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2563eb]"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">Quarto</label>
                <select
                  value={newBookingForm.roomId}
                  onChange={(e) => setNewBookingForm({ ...newBookingForm, roomId: e.target.value })}
                  className="w-full px-3 py-2 text-sm border border-[#e2e8f0] rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-[#2563eb]"
                >
                  <option value="">Selecionar...</option>
                  {rooms.map(r => (
                    <option key={r.id} value={r.id}>{r.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">Check-in</label>
                <input
                  type="date"
                  value={newBookingForm.checkIn}
                  onChange={(e) => setNewBookingForm({ ...newBookingForm, checkIn: e.target.value })}
                  className="w-full px-3 py-2 text-sm border border-[#e2e8f0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2563eb]"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">Check-out</label>
                <input
                  type="date"
                  value={newBookingForm.checkOut}
                  onChange={(e) => setNewBookingForm({ ...newBookingForm, checkOut: e.target.value })}
                  className="w-full px-3 py-2 text-sm border border-[#e2e8f0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2563eb]"
                />
              </div>
              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg bg-[#0f172a] hover:bg-[#1e293b] text-white text-sm font-medium transition cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                Adicionar
              </button>
            </form>

            {/* Tabela editável */}
            <div className="bg-white rounded-2xl border border-[#e2e8f0] shadow-sm overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead className="bg-slate-50 text-slate-600 font-semibold text-xs uppercase tracking-wider border-b border-[#e2e8f0]">
                    <tr>
                      <th className="px-4 py-3">Hóspede</th>
                      <th className="px-4 py-3">Quarto Atual</th>
                      <th className="px-4 py-3">Tipologia</th>
                      <th className="px-4 py-3">Check-in</th>
                      <th className="px-4 py-3">Check-out</th>
                      <th className="px-4 py-3 text-center">Noites</th>
                      <th className="px-4 py-3 text-center">Fixa</th>
                      <th className="px-4 py-3 text-right">Ações</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {bookings.map((b) => (
                      <tr key={b.id} className="hover:bg-slate-50/80 transition">
                        <td className="px-4 py-2.5">
                          <div className="flex items-center gap-2">
                            <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: b.color }} />
                            <input
                              type="text"
                              value={b.guest}
                              onChange={(e) => updateBookingField(b.id, 'guest', e.target.value)}
                              className="w-full bg-transparent border border-transparent hover:border-[#e2e8f0] focus:border-[#2563eb] focus:bg-white rounded px-1.5 py-1 text-sm font-medium text-[#0f172a] focus:outline-none"
                            />
                          </div>
                        </td>
                        <td className="px-4 py-2.5">
                          <select
                            value={b.roomId}
                            onChange={(e) => updateBookingField(b.id, 'roomId', e.target.value)}
                            className="bg-transparent border border-[#e2e8f0] rounded px-2 py-1 text-xs font-medium text-slate-700 focus:outline-none focus:ring-1 focus:ring-[#2563eb]"
                          >
                            {rooms.map(r => (
                              <option key={r.id} value={r.id}>{r.name}</option>
                            ))}
                          </select>
                        </td>
                        <td className="px-4 py-2.5">
                          <span className="px-2 py-0.5 rounded-md text-xs font-medium bg-slate-100 text-slate-700 border border-slate-200/80">
                            {b.type}
                          </span>
                        </td>
                        <td className="px-4 py-2.5">
                          <input
                            type="date"
                            value={b.checkIn}
                            onChange={(e) => updateBookingField(b.id, 'checkIn', e.target.value)}
                            className="bg-transparent border border-transparent hover:border-[#e2e8f0] focus:border-[#2563eb] rounded px-1.5 py-1 text-xs text-slate-600 focus:outline-none"
                          />
                        </td>
                        <td className="px-4 py-2.5">
                          <input
                            type="date"
                            value={b.checkOut}
                            onChange={(e) => updateBookingField(b.id, 'checkOut', e.target.value)}
                            className="bg-transparent border border-transparent hover:border-[#e2e8f0] focus:border-[#2563eb] rounded px-1.5 py-1 text-xs text-slate-600 focus:outline-none"
                          />
                        </td>
                        <td className="px-4 py-2.5 text-center text-xs font-semibold text-slate-700">
                          {Math.max(0, diffDays(b.checkIn, b.checkOut))}
                        </td>
                        <td className="px-4 py-2.5 text-center">
                          <button
                            onClick={() => toggleBookingLock(b.id)}
                            title={b.locked ? 'Desbloquear para permitir alteração' : 'Bloquear neste quarto'}
                            className={`p-1.5 rounded-lg transition cursor-pointer ${
                              b.locked ? 'bg-amber-100 text-amber-700' : 'bg-slate-100 text-slate-400 hover:text-slate-700'
                            }`}
                          >
                            {b.locked ? <Lock className="w-3.5 h-3.5" /> : <Unlock className="w-3.5 h-3.5" />}
                          </button>
                        </td>
                        <td className="px-4 py-2.5 text-right">
                          <button
                            onClick={() => deleteBooking(b.id)}
                            className="p-1.5 text-slate-400 hover:text-red-600 rounded-lg transition cursor-pointer"
                            title="Eliminar reserva"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: RESULTADO OTIMIZADO */}
        {activeTab === 'optimized' && optimizationResult && (
          <div className="space-y-6">
            {/* Cartões KPI Executivos */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-white rounded-xl border border-[#e2e8f0] p-5 shadow-sm">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                    Noites em Blocos Longos (≥7)
                  </span>
                  <TrendingUp className="w-4 h-4 text-[#2563eb]" />
                </div>
                <div className="flex items-baseline gap-2.5">
                  <span className="text-3xl font-bold text-[#0f172a]">
                    {optimizationResult.optimizedStats.longBlockNights}
                  </span>
                  <span className="text-xs font-medium text-[#2563eb] bg-blue-50 px-2 py-0.5 rounded-full">
                    antes: {optimizationResult.originalStats.longBlockNights}
                  </span>
                </div>
                <p className="text-xs text-slate-500 mt-1">Disponibilidade contínua vendável</p>
              </div>

              <div className="bg-white rounded-xl border border-[#e2e8f0] p-5 shadow-sm">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                    Quartos Totalmente Livres
                  </span>
                  <BedDouble className="w-4 h-4 text-emerald-600" />
                </div>
                <div className="flex items-baseline gap-2.5">
                  <span className="text-3xl font-bold text-[#0f172a]">
                    {optimizationResult.optimizedStats.emptyRoomsCount}
                  </span>
                  <span className="text-xs font-medium text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
                    antes: {optimizationResult.originalStats.emptyRoomsCount}
                  </span>
                </div>
                <p className="text-xs text-slate-500 mt-1">Sem reservas durante todo o período</p>
              </div>

              <div className="bg-white rounded-xl border border-[#e2e8f0] p-5 shadow-sm">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                    Total de Alterações Sugeridas
                  </span>
                  <ListChecks className="w-4 h-4 text-amber-600" />
                </div>
                <div className="flex items-baseline gap-2.5">
                  <span className="text-3xl font-bold text-[#0f172a]">
                    {optimizationResult.moves.length}
                  </span>
                  <span className="text-xs text-slate-500">
                    {completedMovesCount} concluídas
                  </span>
                </div>
                <p className="text-xs text-slate-500 mt-1">Dentro da mesma categoria</p>
              </div>

              <div className="bg-white rounded-xl border border-[#e2e8f0] p-5 shadow-sm">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                    Taxa de Compactação
                  </span>
                  <Percent className="w-4 h-4 text-[#0f172a]" />
                </div>
                <div className="flex items-baseline gap-2.5">
                  <span className="text-3xl font-bold text-[#0f172a]">
                    {optimizationResult.optimizedStats.compactionRate}%
                  </span>
                  <span className="text-xs font-medium text-slate-600 bg-slate-100 px-2 py-0.5 rounded-full">
                    antes: {optimizationResult.originalStats.compactionRate}%
                  </span>
                </div>
                <p className="text-xs text-slate-500 mt-1">% de noites livres em blocos ≥ 7</p>
              </div>
            </div>

            {/* Gráfico de Gantt Interativo */}
            <div className="bg-white rounded-2xl border border-[#e2e8f0] shadow-sm overflow-hidden">
              <div className="px-5 py-4 border-b border-[#e2e8f0] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <LayoutGrid className="w-5 h-5 text-[#2563eb]" />
                  <h2 className="text-base font-semibold text-[#0f172a]">
                    Mapa de Ocupação (Gantt)
                  </h2>
                </div>
                <div className="flex bg-slate-100 p-1 rounded-lg border border-[#e2e8f0] self-start sm:self-auto">
                  <button
                    onClick={() => setChartView('original')}
                    className={`px-4 py-1.5 rounded-md text-xs font-semibold transition cursor-pointer ${
                      chartView === 'original' ? 'bg-white text-[#0f172a] shadow-sm' : 'text-slate-600 hover:text-[#0f172a]'
                    }`}
                  >
                    Antes
                  </button>
                  <button
                    onClick={() => setChartView('optimized')}
                    className={`px-4 py-1.5 rounded-md text-xs font-semibold transition cursor-pointer ${
                      chartView === 'optimized' ? 'bg-[#0f172a] text-white shadow-sm' : 'text-slate-600 hover:text-[#0f172a]'
                    }`}
                  >
                    Depois
                  </button>
                </div>
              </div>

              <div className="overflow-x-auto">
                <div className="min-w-[820px]">
                  <div className="flex border-b border-[#e2e8f0] bg-slate-50 sticky top-0 z-10">
                    <div className="w-44 shrink-0 px-3 py-2 text-xs font-semibold text-slate-600 border-r border-[#e2e8f0]">
                      Quarto / Tipologia
                    </div>
                    <div className="flex-1 flex">
                      {dateCols.map(d => {
                        const { dayName, dayNum, isWeekend } = formatDayNumPT(d);
                        return (
                          <div
                            key={d}
                            className={`flex-1 text-center py-2 border-r border-slate-200/70 text-[11px] ${
                              isWeekend ? 'bg-slate-200/50 text-[#0f172a] font-semibold' : 'text-slate-500'
                            }`}
                          >
                            <div>{dayName}</div>
                            <div className="font-bold">{dayNum}</div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {Object.keys(groupedRooms).map(type => (
                    <div key={type}>
                      <div className="bg-slate-100/90 px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-600 border-b border-[#e2e8f0]">
                        {type}
                      </div>
                      {groupedRooms[type].map(room => {
                        const roomBookings = activeBookingsForChart.filter(b => b.roomId === room.id);
                        const isFullyEmpty = roomBookings.length === 0;
                        return (
                          <div key={room.id} className="flex border-b border-slate-100 hover:bg-slate-50/70">
                            <div className="w-44 shrink-0 px-3 py-2.5 border-r border-[#e2e8f0] flex items-center justify-between gap-1">
                              <span className="text-xs font-medium text-[#0f172a] truncate">{room.name}</span>
                              {isFullyEmpty && (
                                <span className="px-1.5 py-0.5 text-[9px] font-bold bg-emerald-100 text-emerald-800 rounded uppercase">
                                  Livre
                                </span>
                              )}
                            </div>
                            <div className="flex-1 relative h-10 flex">
                              {dateCols.map(d => {
                                const { isWeekend } = formatDayNumPT(d);
                                return (
                                  <div
                                    key={d}
                                    className={`flex-1 border-r border-slate-100 ${isWeekend ? 'bg-slate-100/40' : ''}`}
                                  />
                                );
                              })}
                              {roomBookings.map(b => {
                                const totalCols = dateCols.length;
                                const clampedStart = b.checkIn < startDate ? startDate : b.checkIn;
                                const clampedEnd = b.checkOut > endDate ? endDate : b.checkOut;
                                if (clampedStart >= clampedEnd) return null;
                                const startIdx = diffDays(startDate, clampedStart);
                                const span = diffDays(clampedStart, clampedEnd);
                                const leftPct = (startIdx / totalCols) * 100;
                                const widthPct = (span / totalCols) * 100;
                                const wasMoved = chartView === 'optimized' && b.originalRoomId && b.originalRoomId !== b.roomId;

                                return (
                                  <div
                                    key={b.id}
                                    title={`${b.guest} (${formatShortPT(b.checkIn)} – ${formatShortPT(b.checkOut)})${wasMoved ? ` • Alterado do quarto ${b.originalRoomId}` : ''}`}
                                    style={{
                                      left: `calc(${leftPct}% + 2px)`,
                                      width: `calc(${widthPct}% - 4px)`,
                                      backgroundColor: b.color || '#2563eb'
                                    }}
                                    className={`absolute top-1.5 bottom-1.5 rounded px-2 flex items-center gap-1 text-white text-[11px] font-medium shadow-sm overflow-hidden whitespace-nowrap ${
                                      wasMoved ? 'ring-2 ring-amber-400 ring-offset-1' : ''
                                    }`}
                                  >
                                    {b.locked && <Lock className="w-3 h-3 shrink-0 opacity-85" />}
                                    <span className="truncate">{b.guest}</span>
                                  </div>
                                );
                              })}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Painéis inferiores */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Lista de Alterações para Receção */}
              <div className="lg:col-span-6 bg-white rounded-2xl border border-[#e2e8f0] shadow-sm overflow-hidden flex flex-col">
                <div className="px-5 py-4 border-b border-[#e2e8f0] flex items-center justify-between bg-slate-50/50">
                  <div className="flex items-center gap-2">
                    <ListChecks className="w-5 h-5 text-[#2563eb]" />
                    <h3 className="text-sm font-semibold text-[#0f172a]">
                      Lista de Alterações para Receção
                    </h3>
                  </div>
                  <span className="text-xs font-medium text-slate-600 bg-slate-100 px-2.5 py-0.5 rounded-full">
                    {completedMovesCount} / {optimizationResult.moves.length}
                  </span>
                </div>
                <div className="p-4 divide-y divide-slate-100 max-h-96 overflow-y-auto">
                  {optimizationResult.moves.length === 0 ? (
                    <div className="py-10 text-center text-sm text-slate-500">
                      <CheckCircle2 className="w-8 h-8 text-emerald-500 mx-auto mb-2" />
                      O planning já está totalmente otimizado. Não são necessárias alterações.
                    </div>
                  ) : (
                    optimizationResult.moves.map(m => {
                      const isDone = !!checkedMoves[m.id];
                      return (
                        <label
                          key={m.id}
                          className={`flex items-start gap-3 py-3 cursor-pointer transition rounded-lg px-2 hover:bg-slate-50 ${
                            isDone ? 'opacity-50' : ''
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={isDone}
                            onChange={() => toggleMoveChecked(m.id)}
                            className="mt-1 w-4 h-4 rounded border-slate-300 text-[#2563eb] focus:ring-[#2563eb] cursor-pointer"
                          />
                          <div className="flex-1 text-sm">
                            <div className={`font-semibold text-[#0f172a] ${isDone ? 'line-through' : ''}`}>
                              {m.guest}
                              <span className="ml-2 text-xs font-normal text-slate-500">
                                {formatShortPT(m.checkIn)} – {formatShortPT(m.checkOut)} ({m.nights} noites)
                              </span>
                            </div>
                            <div className="text-xs text-slate-600 mt-1.5 flex items-center gap-1.5 flex-wrap">
                              <span className="px-2 py-0.5 bg-slate-100 border border-slate-200 rounded font-medium">
                                {m.fromRoomName}
                              </span>
                              <ArrowRight className="w-3.5 h-3.5 text-[#2563eb]" />
                              <span className="px-2 py-0.5 bg-blue-50 text-[#2563eb] rounded font-semibold border border-blue-200">
                                {m.toRoomName}
                              </span>
                            </div>
                          </div>
                        </label>
                      );
                    })
                  )}
                </div>
              </div>

              {/* Blocos Livres Recuperados */}
              <div className="lg:col-span-6 bg-white rounded-2xl border border-[#e2e8f0] shadow-sm overflow-hidden flex flex-col">
                <div className="px-5 py-4 border-b border-[#e2e8f0] flex items-center justify-between bg-slate-50/50">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-5 h-5 text-emerald-600" />
                    <h3 className="text-sm font-semibold text-[#0f172a]">
                      Blocos Livres Disponíveis (≥ 3 noites)
                    </h3>
                  </div>
                </div>
                <div className="p-4 divide-y divide-slate-100 max-h-96 overflow-y-auto">
                  {optimizationResult.optimizedStats.blocks.map((blk, idx) => (
                    <div key={idx} className="py-3 flex items-center justify-between gap-3">
                      <div>
                        <div className="text-sm font-semibold text-[#0f172a] flex items-center gap-2">
                          {blk.roomName}
                          {blk.isFullEmpty && (
                            <span className="text-[10px] font-bold bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full">
                              Todo o período
                            </span>
                          )}
                        </div>
                        <div className="text-xs text-slate-500 mt-0.5">
                          {formatShortPT(blk.start)} – {formatShortPT(blk.end)} • {blk.type}
                        </div>
                      </div>
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-semibold shrink-0 ${
                          blk.nights >= 7
                            ? 'bg-[#0f172a] text-white'
                            : 'bg-slate-100 text-slate-700 border border-slate-200'
                        }`}
                      >
                        {blk.nights} noites
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
