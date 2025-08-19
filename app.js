/* global React, ReactDOM, Chart */
const { useEffect, useRef, useState } = React;

// ---- Helpers ----
const currencyCOP = (n) => n.toLocaleString('es-CO', { style:'currency', currency:'COP', maximumFractionDigits:0 });

// ---- Nav ----
function Nav(){
  return (
    <header className="sticky top-0 z-40 bg-white/80 backdrop-blur border-b">
      <div className="container flex items-center justify-between h-16">
        <div className="flex items-center gap-3">
          <img src="./assets/hosteria-logo.jpg" alt="HosterIA" className="w-10 h-10 rounded-full object-cover border" />
          <div className="h-font text-xl font-extrabold tracking-tight" style={{color:'var(--color-primary)'}}>HosterIA</div>
          <span className="hidden sm:inline text-sm text-slate-500 ml-2 italic">Todos somos anfitriones</span>
        </div>
        <nav className="hidden md:flex items-center gap-6 text-sm">
          <a href="#servicios" className="hover:opacity-80">Servicios</a>
          <a href="#demo" className="hover:opacity-80">Demo</a>
          <a href="#aliados" className="hover:opacity-80">Alianzas</a>
          <a href="#inversores" className="hover:opacity-80">Inversores</a>
        </nav>
        <div className="flex items-center gap-2">
          <button className="btn" style={{border:'1px solid #e5e7eb'}}>Iniciar sesión</button>
          <a href="#cta" className="btn btn-primary">Empieza Gratis 14 Días</a>
        </div>
      </div>
    </header>
  );
}

// ---- Hero ----
function Hero(){
  return (
    <section className="hero-bg border-b">
      <div className="container py-16 md:py-24 grid md:grid-cols-2 gap-10">
        <div className="flex flex-col justify-center">
          <div className="badge w-fit mb-4">Caso Barrancabermeja</div>
          <h1 className="h-font text-4xl md:text-5xl font-extrabold leading-tight text-slate-900">
            Incrementa tu <span className="text-[var(--color-primary)]">ocupación</span> y profesionaliza tu alojamiento con <span className="text-[var(--color-secondary)]">IA</span>.
          </h1>
          <p className="mt-4 text-slate-600 text-lg">
            Un kit completo para anfitriones: optimización de perfiles, contenido premium, paquetes turísticos y soporte logístico.
          </p>
          <div id="cta" className="mt-6 flex gap-3">
            <a href="#demo" className="btn btn-primary">Ver demo del dashboard</a>
            <a href="#servicios" className="btn" style={{border:'1px solid #e5e7eb'}}>Explorar servicios</a>
          </div>
          <div className="mt-6 text-sm text-slate-500">*+65% de ocupación en 3 meses — pilotos internos.</div>
        </div>
        <div className="card p-4 md:p-6">
          <video controls autoplay muted loop class="rounded-2xl shadow-lg w-full">
            <source src="assets/Testimonio HOSTERIA ‐ Hecho con Clipchamp.mp4" type="video/mp4" />
          </video>
          <div className="text-xs text-slate-500 mt-2">.</div>
        </div>
      </div>
    </section>
  );
}

// ---- Problem with chart ----
function Problem(){
  const canvasRef = useRef(null);
  useEffect(()=>{
    const ctx = canvasRef.current.getContext('2d');
    new Chart(ctx, {
      type:'bar',
      data:{
        labels:['Barrancabermeja','LatAm Prom.'],
        datasets:[{
          label:'Tasa de ocupación (%)',
          data:[38,62],
        }]
      },
      options:{
        responsive:true,
        plugins:{ legend:{ display:false } },
        scales:{ y:{ beginAtZero:true, max:100 } }
      }
    });
  },[]);

  return (
    <section className="container py-16">
      <div className="grid md:grid-cols-2 gap-10 items-center">
        <div>
          <h2 className="h-font text-3xl font-bold">El problema</h2>
          <p className="mt-3 text-slate-600">
            Anfitriones pierden ingresos por perfiles poco optimizados, fotos mediocres y falta de paquetes locales. HosterIA combina datos y producción de contenido para cerrar esa brecha.
          </p>
          <div className="mt-4 p-4 border rounded-lg text-sm italic bg-white">
            “cifras de uso de AIRbn” — Testimonio .
             <img 
    src="assets/cifras arbn.webp" 
    alt="Cifras Airbnb" 
    className="mt-3 rounded-lg shadow-md w-full"
  />
            
            
          </div>
        </div>
        <div className="card p-6">
          <canvas ref={canvasRef} height="200"></canvas>
        </div>
      </div>
    </section>
  );
}

// ---- Services ----
const services = [
  {
    title:'Optimización de Perfiles',
    desc:'Mejoramos títulos, descripciones y precios para destacar en Airbnb.',
    hint:'Hover para ver detalles',
    detail:'Checklist SEO, calendario inteligente y mensajería pre y post-estadía.',
  },
  {
    title:'Material Profesional',
    desc:'Fotos y video con estándares “booking-ready”.',
    hint:'Comparativa antes/después',
    detail:'Galería deslizable y presets de edición consistentes a la marca.',
  },
  {
    title:'Paquetes Turísticos',
    desc:'Diseño de experiencias locales con reparto de ingresos.',
    hint:'Mapa interactivo',
    detail:'Ej.: Río Magdalena, city tours y gastronomía.',
  },
  {
    title:'Soporte Logístico',
    desc:'Automatización de respuestas y métricas en tiempo real.',
    hint:'Dashboard simulado',
    detail:'SLA de 2h, plantillas multilenguaje y estado de tareas.',
  },
];

function Services(){
  const [hoverIndex, setHoverIndex] = useState(null);
  return (
    <section id="servicios" className="bg-white border-y">
      <div className="container py-16">
        <h2 className="h-font text-3xl font-bold mb-8">Kit de servicios</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((s,i)=>(
            <div key={i}
                 onMouseEnter={()=>setHoverIndex(i)}
                 onMouseLeave={()=>setHoverIndex(null)}
                 className="card p-5 transition-all duration-150 hover:-translate-y-1 border">
              <div className="text-xs badge mb-3">{s.hint}</div>
              <h3 className="h-font text-xl font-semibold">{s.title}</h3>
              <p className="text-sm text-slate-600 mt-2">{s.desc}</p>
              <div className={"mt-4 text-sm " + (hoverIndex===i?'opacity-100':'opacity-0')}
                   style={{transition:'opacity .2s ease'}}>
                <div className="p-3 rounded bg-[var(--neutral-50)] border">{s.detail}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ---- Demo / Simulator ----
function Demo(){
  const [form, setForm] = useState({ ubicacion:'Barrancabermeja', tipo:'Apartamento', precio:200000 });
  const [projection, setProjection] = useState(null);

  const compute = () => {
    // Regla simple para demo: +18% precio medio con optimización + 25% ocupación
    const boostRevenue = (form.precio * 0.18) + (form.precio * 0.25);
    const result = Math.round(boostRevenue * 12); // mensual * 12 para anual (aproximado)
    setProjection({ monthly: Math.round(boostRevenue), yearly: result });
  };

  return (
    <section id="demo" className="container py-16">
      <div className="grid lg:grid-cols-2 gap-10 items-start">
        <div className="card p-6">
          <h2 className="h-font text-2xl font-bold">Simulador de resultados</h2>
          <p className="text-slate-600 mt-2 text-sm">Ajusta tus datos y estima ingresos adicionales con HosterIA.</p>
          <div className="mt-4 grid sm:grid-cols-2 gap-4">
            <label className="text-sm">
              <span className="block mb-1">Ubicación</span>
              <select value={form.ubicacion} onChange={e=>setForm({...form, ubicacion:e.target.value})} className="w-full p-2 rounded border">
                <option>Barrancabermeja</option>
                <option>Medellín</option>
                <option>Bogotá</option>
                <option>Cartagena</option>
              </select>
            </label>
            <label className="text-sm">
              <span className="block mb-1">Tipo de alojamiento</span>
              <select value={form.tipo} onChange={e=>setForm({...form, tipo:e.target.value})} className="w-full p-2 rounded border">
                <option>Apartamento</option>
                <option>Casa</option>
                <option>Habitación</option>
              </select>
            </label>
            <label className="text-sm sm:col-span-2">
              <span className="block mb-1">Precio actual por noche (COP)</span>
              <input type="number" value={form.precio} onChange={e=>setForm({...form, precio:parseInt(e.target.value||0)})}
                     className="w-full p-3 rounded border" min="0" step="1000" />
            </label>
          </div>
          <button onClick={compute} className="btn btn-primary mt-4">Calcular</button>

          {projection && (
            <div className="mt-6 grid sm:grid-cols-2 gap-4">
              <div className="card p-4">
                <div className="text-xs text-slate-500">Ingreso adicional mensual</div>
                <div className="kpi h-font text-2xl font-bold">{currencyCOP(projection.monthly)}</div>
              </div>
              <div className="card p-4">
                <div className="text-xs text-slate-500">Ingreso adicional anual</div>
                <div className="kpi h-font text-2xl font-bold">{currencyCOP(projection.yearly)}</div>
              </div>
            </div>
          )}

          {/* BACKEND: colocar aquí la llamada a Firebase para guardar leads del simulador.
              Ejemplo: firebase.firestore().collection('simulatorLeads').add({form, projection, createdAt: Date.now()}) */}
        </div>

        <div className="grid gap-4">
          <div className="card p-5">
            <h3 className="h-font font-semibold">Vista previa del panel</h3>
            <div className="grid grid-cols-3 gap-3 mt-3">
              <div className="p-3 rounded bg-[var(--neutral-50)] border">
                <div className="text-xs text-slate-500">Ocupación</div>
                <div className="kpi text-xl font-bold">78%</div>
              </div>
              <div className="p-3 rounded bg-[var(--neutral-50)] border">
                <div className="text-xs text-slate-500">Reviews</div>
                <div className="kpi text-xl font-bold">4.8★</div>
              </div>
              <div className="p-3 rounded bg-[var(--neutral-50)] border">
                <div className="text-xs text-slate-500">Paquetes vendidos</div>
                <div className="kpi text-xl font-bold">32</div>
              </div>
            </div>
            <button className="btn btn-primary mt-4">Configura tu primer paquete en 2 minutos</button>
          </div>

          <div className="card p-5">
            <div className="text-xs badge mb-1">HosterIA Brain</div>
            <p className="text-sm text-slate-600">
              Algoritmo que analiza tendencias, competencia, clima y eventos para sugerir pricing y experiencias.
            </p>
            {/* BACKEND: Conectar aquí el motor de IA/pricing dinámico cuando exista API propia */}
          </div>
        </div>
      </div>
    </section>
  );
}

// ---- Alliances ----
function Alliances(){
  return (
    <section id="aliados" className="border-y bg-white">
      <div className="container py-16">
        <h2 className="h-font text-3xl font-bold mb-2">Alianzas globales</h2>
        <p className="text-slate-600">Puntos de expansión y socios estratégicos.</p>
        <div className="grid md:grid-cols-3 gap-6 mt-6">
          <div className="card p-5">
            <h4 className="font-semibold">Barrancabermeja</h4>
            <p className="text-sm text-slate-600">Activo</p>
          </div>
          <div className="card p-5">
            <h4 className="font-semibold">Lisboa</h4>
            <p className="text-sm text-slate-600">Próximamente 2025</p>
          </div>
          <div className="card p-5">
            <h4 className="font-semibold">CDMX</h4>
            <p className="text-sm text-slate-600">Próximamente 2025</p>
          </div>
        </div>
        <div className="text-xs text-slate-500 mt-4">Integraciones objetivo: Airbnb, Cámaras de Comercio, TourRadar.</div>
      </div>
    </section>
  );
}

// ---- Investors (password gate) ----
function Investors(){
  const [access, setAccess] = useState(false);
  const [pwd, setPwd] = useState('');
  const tryAccess = () => {
    // PASSWORD: cambia 'hosteria2024' por un secreto en entorno/Backend.
    if(pwd === 'hosteria2024') setAccess(true);
  };
  return (
    <section id="inversores" className="container py-16">
      <h2 className="h-font text-3xl font-bold">Para inversores</h2>
      {!access ? (
        <div className="card p-6 mt-4 max-w-lg">
          <p className="text-sm text-slate-600">Acceso con contraseña.</p>
          <div className="flex gap-2 mt-3">
            <input type="password" className="p-3 rounded border w-full" placeholder="Contraseña"
                   value={pwd} onChange={e=>setPwd(e.target.value)} />
            <button className="btn btn-primary" onClick={tryAccess}>Entrar</button>
          </div>
          <div className="text-xs text-slate-500 mt-2">Demo: usa <code>hosteria2024</code>.</div>
          {/* BACKEND: Reemplazar por Firebase Auth (email/password o magic link) */}
        </div>
      ) : (
        <div className="grid lg:grid-cols-2 gap-6 mt-6">
          <div className="card p-5">
            <h3 className="h-font font-semibold mb-2">Modelo financiero</h3>
            <table className="w-full text-sm">
              <thead><tr className="text-left text-slate-500">
                <th className="py-2">Escenario</th><th>Suscripción</th><th>Comisión</th></tr></thead>
              <tbody>
                <tr><td className="py-2">Conservador</td><td>$70.000 COP/mes</td><td>15%</td></tr>
                <tr><td className="py-2">Realista</td><td>$70.000 COP/mes</td><td>15%</td></tr>
                <tr><td className="py-2">Optimista</td><td>$70.000 COP/mes</td><td>15%</td></tr>
              </tbody>
            </table>
          </div>
          <div className="card p-5">
            <h3 className="h-font font-semibold mb-2">Roadmap tecnológico</h3>
            <ol className="list-decimal pl-6 text-sm text-slate-700">
              <li>Fase 1: MVP Colombia</li>
              <li>Fase 2: Integración API Airbnb</li>
              <li>Fase 3: Motor de IA para pricing dinámico</li>
            </ol>
          </div>
        </div>
      )}
    </section>
  );
}

// ---- Footer ----
function Footer(){
  return (
    <footer className="mt-16 border-t">
      <div className="container py-10 flex flex-col md:flex-row items-center md:items-start justify-between gap-6">
        <div className="flex items-center gap-3">
          <img src="./assets/hosteria-logo.jpg" className="w-8 h-8 rounded-full object-cover border" />
          <div className="h-font font-bold">HosterIA</div>
        </div>
        <p className="text-sm text-slate-500 md:max-w-xl">“HosterIA no vende software; empodera microemprendedores turísticos para competir en igualdad de condiciones. De Barrancabermeja al mundo: 5 millones de anfitriones nos esperan.”</p>
        <div className="text-xs text-slate-400">© {new Date().getFullYear()} HosterIA</div>
      </div>
    </footer>
  );
}

function App(){
  return (
    <main>
      <Nav/>
      <Hero/>
      <Problem/>
      <Services/>
      <Demo/>
      <Alliances/>
      <Investors/>
      <Footer/>
    </main>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App/>);
