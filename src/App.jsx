import React, { useState } from 'react';
import { 
  Briefcase, 
  School, 
  Cpu, 
  Users, 
  TrendingUp, 
  CheckCircle, 
  Layers, 
  FileText, 
  Settings, 
  Target,
  ArrowRight,
  GraduationCap,
  Film,
  Code,
  Award,
  Zap
} from 'lucide-react';

const AbaDashboard = () => {
  const [activeScenario, setActiveScenario] = useState('scuola');

  const scenarios = {
    scuola: {
      title: "Scenario 1: Mondo Scuola",
      subtitle: "Paolagen.ai + PNRR + Network",
      icon: <School className="w-8 h-8 text-white" />,
      color: "from-blue-500 to-cyan-400",
      lightColor: "bg-blue-50",
      borderColor: "border-blue-200",
      flow: [
        { step: "1", actor: "Ldl + Aba2020", action: "Co-Sviluppo Prodotto", detail: "Visione Tech + Feedback didattico reale per affinare il prodotto" },
        { step: "2", actor: "InnovaEdu + Aba Network", action: "Distribuzione & Accesso", detail: "Vendita + Accesso diretto alla rete scuole fidelizzata" },
        { step: "3", actor: "Aba2020", action: "Delivery & Operations", detail: "Formazione Docenti & Gestione Bando PNRR" }
      ],
      abaRole: [
        "Sviluppo Prodotto: Supporto nella definizione delle feature didattiche basato sui bisogni reali delle scuole.",
        "Accesso al Network: Messa a disposizione immediata della rete capillare di scuole partner per accelerare la diffusione.",
        "Formazione Docenti: Corsi sull'uso di Paolagen.ai nella didattica (es. AI per le STEM).",
        "Gestione Bando: Segreteria completa e rendicontazione PNRR (zero burocrazia per la scuola)."
      ]
    },
    corporate: {
      title: "Scenario 2: Corporate",
      subtitle: "FS Technology - Reskilling",
      icon: <Briefcase className="w-8 h-8 text-white" />,
      color: "from-emerald-500 to-teal-400",
      lightColor: "bg-emerald-50",
      borderColor: "border-emerald-200",
      flow: [
        { step: "1", actor: "Ldl + Aba2020", action: "Proposta Congiunta", detail: "Piano di Reskilling" },
        { step: "2", actor: "Laboratorio delle Idee", action: "Strategy & Platform", detail: "LXP & Employer Branding" },
        { step: "3", actor: "Aba2020", action: "Execution & PMO", detail: "Bootcamp Tecnici & Gestione Aule" }
      ],
      abaRole: [
        "Erogazione Bootcamp: Formazione hard skills (Coding, AI, Data, IoT).",
        "Gestione PMO: Segreteria, aule virtuali, calendari e reportistica di avanzamento per migliaia di dipendenti."
      ]
    }
  };

  const portfolio = [
    {
      partner: "LUISS Guido Carli",
      theme: "bg-blue-900",
      text: "text-white",
      border: "border-blue-800",
      projects: [
        { name: "42 Roma Luiss & PCTO", desc: "Gestione campus, Piscine PCTO per le scuole e raccordo con partner corporate.", icon: <Code size={16} /> },
        { name: "Summer Schools & PCTO", desc: "Percorsi di orientamento validi PCTO, attivando una rete capillare di Licei.", icon: <School size={16} /> },
        { name: "Lauree Digitali", desc: "Delivery corsi innovativi e gestione didattica.", icon: <GraduationCap size={16} /> }
      ]
    },
    {
      partner: "UCBM - Campus Bio-Medico",
      theme: "bg-emerald-700",
      text: "text-white",
      border: "border-emerald-600",
      projects: [
        { name: "Summer Schools", desc: "Organizzazione logistica e didattica delle settimane di orientamento universitario.", icon: <School size={16} /> }
      ]
    },
    {
      partner: "NYFA - Hollywood Must",
      theme: "bg-red-700",
      text: "text-white",
      border: "border-red-600",
      projects: [
        { name: "Hollywood Must & PCTO", desc: "Programma immersivo cinema valido PCTO, con ampio network di licei aderenti.", icon: <Film size={16} /> }
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800">
      
      {/* Vivid Header with Gradient */}
      <header className="bg-gradient-to-r from-indigo-900 via-blue-800 to-indigo-900 text-white shadow-lg">
        {/* Changed: Removed max-w-7xl and mx-auto, used w-full */}
        <div className="w-full px-4 py-8 md:px-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center">
            <div>
              <div className="flex items-center space-x-2 mb-2">
                <div className="bg-white/20 p-1.5 rounded backdrop-blur-sm">
                  <Zap className="text-yellow-400 w-5 h-5" fill="currentColor" />
                </div>
                <span className="text-blue-100 font-semibold tracking-wider text-sm uppercase">Proposta Strategica</span>
              </div>
              <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">Aba2020 <span className="text-blue-300 font-light">+</span> Laboratorio delle Idee</h1>
              <p className="text-blue-100 max-w-2xl text-lg">
                Integrazione della filiera formativa: Visione + Distribuzione + <span className="font-bold text-white border-b-2 border-yellow-400">Delivery Operativa</span>.
              </p>
            </div>
            <div className="mt-6 md:mt-0 hidden md:block">
              <div className="bg-white/10 backdrop-blur-md px-6 py-4 rounded-2xl border border-white/20 text-center">
                <p className="text-xs text-blue-200 uppercase font-bold mb-1">Data Proposta</p>
                <p className="text-xl font-bold">21 Nov 2025</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Changed: Removed max-w-7xl and mx-auto, used w-full */}
      <main className="w-full px-4 py-8 md:px-8 -mt-8">
        
        {/* Executive Summary Cards - Colorful & Elevated */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden group border-t-4 border-blue-500">
            <div className="p-6">
              <div className="flex items-center space-x-3 mb-4">
                <div className="p-3 bg-blue-100 text-blue-600 rounded-lg group-hover:bg-blue-600 group-hover:text-white transition-colors">
                  <Target size={24} />
                </div>
                <h3 className="font-bold text-lg text-slate-800">Obiettivo</h3>
              </div>
              <p className="text-slate-600 text-sm leading-relaxed">
                Diventare il <strong>Partner Esecutivo "End-to-End"</strong>. Aba2020 fornisce l'infrastruttura operativa per scalare la delivery senza appesantire la strategia.
              </p>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden group border-t-4 border-amber-500">
            <div className="p-6">
              <div className="flex items-center space-x-3 mb-4">
                <div className="p-3 bg-amber-100 text-amber-600 rounded-lg group-hover:bg-amber-500 group-hover:text-white transition-colors">
                  <Settings size={24} />
                </div>
                <h3 className="font-bold text-lg text-slate-800">Il Problema</h3>
              </div>
              <p className="text-slate-600 text-sm leading-relaxed">
                Visione e Distribuzione non bastano. Il collo di bottiglia è la <strong>Delivery Operativa</strong>: la capacità di gestire progetti complessi in modo impeccabile.
              </p>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden group border-t-4 border-indigo-500">
            <div className="p-6">
              <div className="flex items-center space-x-3 mb-4">
                <div className="p-3 bg-indigo-100 text-indigo-600 rounded-lg group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                  <Layers size={24} />
                </div>
                <h3 className="font-bold text-lg text-slate-800">Il Modello</h3>
              </div>
              <p className="text-slate-600 text-sm leading-relaxed">
                Ecosistema a 3 attori: <strong>Vision</strong> (Ldl), <strong>Distribuzione</strong>, e <strong>Delivery</strong> (Aba2020) per gestire la complessità senza sovrapposizioni.
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
          
          {/* Left Column: Aba2020 Assets - Styled as a Feature List */}
          <div className="lg:col-span-4">
            <div className="bg-white rounded-2xl shadow-sm h-full overflow-hidden border border-slate-100 flex flex-col">
              <div className="bg-slate-900 p-6 text-white">
                <h2 className="text-xl font-bold flex items-center">
                  <Cpu className="mr-3 text-cyan-400" />
                  La Macchina Operativa
                </h2>
                <p className="text-slate-400 text-xs mt-1 uppercase tracking-wider">Gli Asset di Aba2020</p>
              </div>
              
              <div className="p-6 space-y-6 flex-grow">
                <div className="relative pl-6 border-l-2 border-blue-500">
                  <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-blue-500 ring-4 ring-white"></div>
                  <h4 className="font-bold text-blue-900 mb-2 text-lg">Competenze Verticali</h4>
                  <ul className="text-sm text-slate-600 space-y-2">
                    <li className="flex items-center font-medium"><div className="w-2 h-2 bg-blue-400 rounded-full mr-2"></div>Coding (Python, C++, Java)</li>
                    <li className="flex items-center font-medium"><div className="w-2 h-2 bg-blue-400 rounded-full mr-2"></div>Finanza & Management</li>
                    <li className="flex items-center font-medium"><div className="w-2 h-2 bg-blue-400 rounded-full mr-2"></div>Elettronica & IoT</li>
                  </ul>
                </div>

                <div className="relative pl-6 border-l-2 border-amber-500">
                  <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-amber-500 ring-4 ring-white"></div>
                  <h4 className="font-bold text-amber-900 mb-2 text-lg">Gestione End-to-End</h4>
                  <ul className="text-sm text-slate-600 space-y-2">
                    <li className="flex items-center font-medium"><div className="w-2 h-2 bg-amber-400 rounded-full mr-2"></div>Segreteria Didattica</li>
                    <li className="flex items-center font-medium"><div className="w-2 h-2 bg-amber-400 rounded-full mr-2"></div>Coordinamento Docenti</li>
                    <li className="flex items-center font-medium"><div className="w-2 h-2 bg-amber-400 rounded-full mr-2"></div>Rendicontazione PNRR/FSE</li>
                  </ul>
                </div>

                <div className="relative pl-6 border-l-2 border-emerald-500">
                  <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-emerald-500 ring-4 ring-white"></div>
                  <h4 className="font-bold text-emerald-900 mb-2 text-lg">Network Strategico</h4>
                  <ul className="text-sm text-slate-600 space-y-2">
                    <li className="flex items-center font-medium"><div className="w-2 h-2 bg-emerald-400 rounded-full mr-2"></div>Rete Licei & Scuole</li>
                    <li className="flex items-center font-medium"><div className="w-2 h-2 bg-emerald-400 rounded-full mr-2"></div>Partner Corporate 42</li>
                    <li className="flex items-center font-medium"><div className="w-2 h-2 bg-emerald-400 rounded-full mr-2"></div>Ecosistema Universitario</li>
                  </ul>
                </div>
              </div>
              <div className="bg-slate-50 p-4 border-t border-slate-100 text-center">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Ready to Deploy</span>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Scenarios - Color Themed */}
          <div className="lg:col-span-8">
            <div className="bg-white rounded-2xl shadow-sm h-full overflow-hidden border border-slate-100 flex flex-col">
              <div className="p-6 border-b border-slate-100 flex flex-col sm:flex-row justify-between items-center gap-4">
                <h2 className="text-xl font-bold flex items-center text-slate-800">
                  <TrendingUp className="mr-2 text-indigo-600" />
                  Scenari Operativi
                </h2>
                <div className="flex bg-slate-100 p-1.5 rounded-xl">
                  <button
                    onClick={() => setActiveScenario('scuola')}
                    className={`px-6 py-2 rounded-lg text-sm font-bold transition-all shadow-sm ${
                      activeScenario === 'scuola' 
                        ? 'bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-blue-200' 
                        : 'text-slate-500 hover:bg-slate-200 shadow-transparent'
                    }`}
                  >
                    Mondo Scuola
                  </button>
                  <button
                    onClick={() => setActiveScenario('corporate')}
                    className={`px-6 py-2 rounded-lg text-sm font-bold transition-all shadow-sm ${
                      activeScenario === 'corporate' 
                        ? 'bg-gradient-to-r from-emerald-600 to-teal-500 text-white shadow-emerald-200' 
                        : 'text-slate-500 hover:bg-slate-200 shadow-transparent'
                    }`}
                  >
                    Corporate
                  </button>
                </div>
              </div>

              {/* Dynamic Scenario Content */}
              <div className="p-6 flex-grow flex flex-col animate-fadeIn">
                {/* Header Card for Scenario */}
                <div className={`flex items-center p-6 rounded-2xl bg-gradient-to-r ${scenarios[activeScenario].color} text-white shadow-lg mb-8 relative overflow-hidden`}>
                  <div className="absolute right-0 top-0 h-full w-1/2 bg-white/10 transform skew-x-12 translate-x-12"></div>
                  <div className="mr-6 p-4 bg-white/20 backdrop-blur-sm rounded-xl shadow-inner">
                    {scenarios[activeScenario].icon}
                  </div>
                  <div className="relative z-10">
                    <h3 className="text-2xl font-bold mb-1">{scenarios[activeScenario].title}</h3>
                    <p className="text-blue-50 opacity-90 font-medium">{scenarios[activeScenario].subtitle}</p>
                  </div>
                </div>

                {/* Flow Diagram */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                  {scenarios[activeScenario].flow.map((item, idx) => (
                    <div key={idx} className="relative group">
                      <div className={`h-full bg-white p-5 rounded-xl border-2 ${scenarios[activeScenario].borderColor} hover:shadow-lg transition-all flex flex-col items-center text-center group-hover:-translate-y-1`}>
                        <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-8 h-8 bg-slate-800 text-white rounded-full flex items-center justify-center font-bold text-sm ring-4 ring-white">
                          {item.step}
                        </div>
                        <div className="mt-4">
                           <h4 className="font-bold text-slate-800 mb-1">{item.actor}</h4>
                           <p className={`text-xs font-bold uppercase tracking-wider mb-3 ${activeScenario === 'scuola' ? 'text-blue-600' : 'text-emerald-600'}`}>{item.action}</p>
                           <p className="text-sm text-slate-500 leading-snug bg-slate-50 p-2 rounded-lg w-full">{item.detail}</p>
                        </div>
                      </div>
                      {/* Connector arrow only on desktop and not last item */}
                      {idx < 2 && (
                        <div className="hidden md:block absolute top-1/2 -right-3 z-10 text-slate-300">
                          <ArrowRight size={24} />
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                {/* Aba Role Box */}
                <div className={`${scenarios[activeScenario].lightColor} rounded-xl p-6 mt-auto border ${scenarios[activeScenario].borderColor}`}>
                  <h4 className="font-bold text-slate-800 mb-4 flex items-center text-lg">
                    <CheckCircle className={`w-6 h-6 mr-2 ${activeScenario === 'scuola' ? 'text-blue-600' : 'text-emerald-600'}`} />
                    Ruolo Chiave Aba2020
                  </h4>
                  <div className="grid md:grid-cols-2 gap-4">
                    {scenarios[activeScenario].abaRole.map((role, idx) => (
                      <div key={idx} className="flex items-start bg-white p-4 rounded-lg shadow-sm border border-slate-100/50">
                        <div className={`mt-1 w-2 h-2 rounded-full flex-shrink-0 mr-3 ${activeScenario === 'scuola' ? 'bg-blue-500' : 'bg-emerald-500'}`}></div>
                        <p className="text-slate-700 text-sm leading-relaxed">{role}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* VIBRANT TRACK RECORD SECTION */}
        <div className="mb-12">
          <div className="flex items-center mb-6">
            <div className="p-3 bg-indigo-100 text-indigo-700 rounded-xl mr-4">
              <Award className="w-8 h-8" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-slate-900">Track Record & Success Stories</h2>
              <p className="text-slate-500">L'esperienza concreta di Aba2020 con partner d'eccellenza</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {portfolio.map((item, idx) => (
              <div key={idx} className={`rounded-2xl overflow-hidden shadow-lg transition-transform hover:scale-[1.02] duration-300 flex flex-col`}>
                {/* Colored Header */}
                <div className={`${item.theme} p-5 flex items-center justify-between`}>
                  <h3 className={`text-lg font-bold ${item.text}`}>{item.partner}</h3>
                  <div className="bg-white/20 p-2 rounded-lg backdrop-blur-sm text-white">
                    {idx === 0 ? <GraduationCap size={20}/> : idx === 1 ? <School size={20}/> : <Film size={20}/>}
                  </div>
                </div>
                
                {/* Content */}
                <div className="bg-white p-6 flex-grow border-x border-b border-slate-100 rounded-b-2xl">
                  <div className="space-y-5">
                    {item.projects.map((project, pIdx) => (
                      <div key={pIdx} className="flex group">
                        <div className={`mt-0.5 mr-4 p-2 rounded-lg ${item.theme} bg-opacity-10 text-slate-700 group-hover:bg-opacity-20 transition-colors`}>
                          {React.cloneElement(project.icon, { 
                            color: idx === 0 ? '#1e3a8a' : idx === 1 ? '#047857' : '#b91c1c' 
                          })}
                        </div>
                        <div>
                          <h4 className="font-bold text-slate-800 text-sm">{project.name}</h4>
                          <p className="text-xs text-slate-500 mt-1 leading-relaxed">{project.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </main>
    </div>
  );
};

export default AbaDashboard;