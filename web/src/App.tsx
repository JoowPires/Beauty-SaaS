import { useState, useEffect } from 'react';

// --- CONFIGURAÇÕES ---
const API_URL = 'http://localhost:3000';

// --- COMPONENTE 1: LOGIN / CADASTRO ---
function LoginPage({ onLogin }: { onLogin: (token: string) => void }) {
  const [isRegistering, setIsRegistering] = useState(false);
  const [loading, setLoading] = useState(false);

  // Campos
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [salonName, setSalonName] = useState('');

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    const endpoint = isRegistering ? '/auth/register' : '/auth/login';
    const body = isRegistering ? { email, password, name, salonName } : { email, password };

    try {
      const res = await fetch(`${API_URL}${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
      });
      const data = await res.json();

      if (res.ok) {
        if (isRegistering) {
          alert('✅ Conta criada! Faça login agora.');
          setIsRegistering(false);
        } else {
          onLogin(data.access_token);
        }
      } else {
        alert('❌ Erro: ' + (data.message || 'Verifique os dados'));
      }
    } catch (err) { alert('Erro de conexão'); }
    finally { setLoading(false); }
  }

  return (
    <div className="min-h-screen bg-blue-900 flex items-center justify-center p-4">
      <div className="bg-white p-8 rounded-lg shadow-xl w-full max-w-sm">
        <h1 className="text-3xl font-bold text-center mb-6 text-gray-800">
          {isRegistering ? 'Criar Conta' : 'Beauty SaaS'}
        </h1>
        <form onSubmit={handleSubmit} className="space-y-4">
          {isRegistering && (
            <>
              <input placeholder="Seu Nome" className="w-full p-2 border rounded" required value={name} onChange={e => setName(e.target.value)} />
              <input placeholder="Nome do Salão" className="w-full p-2 border rounded" required value={salonName} onChange={e => setSalonName(e.target.value)} />
            </>
          )}
          <input type="email" placeholder="Email" className="w-full p-2 border rounded" required value={email} onChange={e => setEmail(e.target.value)} />
          <input type="password" placeholder="Senha" className="w-full p-2 border rounded" required value={password} onChange={e => setPassword(e.target.value)} />
          <button disabled={loading} className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700 font-bold">
            {loading ? 'Carregando...' : (isRegistering ? 'Cadastrar' : 'Entrar')}
          </button>
        </form>
        <button onClick={() => setIsRegistering(!isRegistering)} className="w-full mt-4 text-sm text-blue-600 hover:underline">
          {isRegistering ? 'Já tenho conta' : 'Não tenho conta? Cadastre-se'}
        </button>
      </div>
    </div>
  );
}

// --- COMPONENTE 2: DASHBOARD ---
function Dashboard({ token, onLogout }: { token: string, onLogout: () => void }) {
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [appointments, setAppointments] = useState<any[]>([]);
  
  // DADOS DINÂMICOS
  const [services, setServices] = useState<any[]>([]);
  const [customers, setCustomers] = useState<any[]>([]);
  
  const [selectedService, setSelectedService] = useState('');
  const [selectedCustomer, setSelectedCustomer] = useState('');

  // Pega o ID do profissional logado direto do Token (Payload)
  const professionalId = JSON.parse(atob(token.split('.')[1])).sub;

  useEffect(() => {
    const headers = { 'Authorization': `Bearer ${token}` };

    // 1. Busca Serviços
    fetch(`${API_URL}/services`, { headers }).then(r => r.json()).then(data => {
      setServices(data);
      if(data.length > 0) setSelectedService(data[0].id);
    });

    // 2. Busca Clientes
    fetch(`${API_URL}/customers`, { headers }).then(r => r.json()).then(data => {
      setCustomers(data);
      if(data.length > 0) setSelectedCustomer(data[0].id);
    });

    loadAppointments();
  }, [token]);

  function loadAppointments() {
    fetch(`${API_URL}/appointments`, {
      headers: { 'Authorization': `Bearer ${token}` }
    })
    .then(r => r.json())
    .then(data => setAppointments(data));
  }

  async function handleBook() {
    if (!date || !time || !selectedService || !selectedCustomer) return alert('Preencha tudo!');
    
    const startDateTime = new Date(`${date}T${time}:00.000Z`).toISOString();

    const res = await fetch(`${API_URL}/appointments`, {
      method: 'POST',
      headers: { 
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}` 
      },
      body: JSON.stringify({
        customerId: selectedCustomer,
        professionalId: professionalId, // Seu ID real!
        serviceId: selectedService,
        startTime: startDateTime
      })
    });

    if (res.ok) {
      alert('✅ Agendado!');
      loadAppointments();
    } else {
      const err = await res.json();
      alert('Erro: ' + err.message);
    }
  }

  function formatDate(iso: string) {
    return new Date(iso).toLocaleString('pt-BR', { day:'2-digit', month:'2-digit', hour:'2-digit', minute:'2-digit'});
  }

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center p-4">
      <div className="w-full max-w-4xl flex justify-between items-center mb-8">
        <h1 className="text-2xl font-bold text-gray-800">Painel de Gestão</h1>
        <button onClick={onLogout} className="text-red-500 hover:text-red-700 font-bold">Sair</button>
      </div>

      <div className="grid md:grid-cols-2 gap-8 w-full max-w-4xl">
        {/* FORMULÁRIO */}
        <div className="bg-white p-6 rounded-lg shadow-md h-fit space-y-4">
          <h2 className="text-xl font-semibold text-blue-600 mb-4">Novo Agendamento</h2>
          
          <div>
            <label className="block text-sm text-gray-600">Serviço</label>
            <select className="w-full p-2 border rounded" value={selectedService} onChange={e => setSelectedService(e.target.value)}>
              {services.map(s => <option key={s.id} value={s.id}>{s.name} ({s.durationMin}min)</option>)}
            </select>
          </div>

          <div>
            <label className="block text-sm text-gray-600">Cliente</label>
            <select className="w-full p-2 border rounded" value={selectedCustomer} onChange={e => setSelectedCustomer(e.target.value)}>
              {customers.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block text-sm text-gray-600">Data</label>
              <input type="date" className="w-full p-2 border rounded" value={date} onChange={e => setDate(e.target.value)} />
            </div>
            <div>
              <label className="block text-sm text-gray-600">Hora</label>
              <input type="time" className="w-full p-2 border rounded" value={time} onChange={e => setTime(e.target.value)} />
            </div>
          </div>

          <button onClick={handleBook} className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 font-bold">
            Confirmar Agendamento
          </button>
        </div>

        {/* LISTA */}
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold mb-4 text-gray-700">Agenda Confirmada</h2>
          <div className="space-y-2 max-h-96 overflow-y-auto">
            {appointments.length === 0 && <p className="text-gray-400 text-center py-4">Nenhum horário marcado.</p>}
            {appointments.map((app: any) => (
              <div key={app.id} className="p-3 border-l-4 border-green-500 bg-gray-50 text-sm">
                <p className="font-bold text-gray-800">{app.service?.name}</p>
                <div className="flex justify-between mt-1 text-gray-600">
                  <span>{app.customer?.name}</span>
                  <span className="font-mono">{formatDate(app.startTime)}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// --- APP PRINCIPAL ---
export default function App() {
  const [token, setToken] = useState<string | null>(localStorage.getItem('token'));
  function login(newToken: string) { localStorage.setItem('token', newToken); setToken(newToken); }
  function logout() { localStorage.removeItem('token'); setToken(null); }
  return token ? <Dashboard token={token} onLogout={logout} /> : <LoginPage onLogin={login} />;
}