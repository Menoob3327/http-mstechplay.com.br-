import React from 'react';
import { Hero } from './components/Hero';
import { Features } from './components/Features';
import { WhatsAppButton } from './components/WhatsAppButton';
import { ChatBot } from './components/ChatBot';
import { Tv } from 'lucide-react';

function App() {
  const phoneNumber = "5517991945007";
  const whatsappUrl = `https://wa.me/${phoneNumber}`;

  return (
    <div className="min-h-screen font-sans selection:bg-brand-500 selection:text-white">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-slate-900/80 backdrop-blur-md border-b border-white/5">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2 text-white font-bold text-xl md:text-2xl">
            <div className="bg-brand-600 p-1.5 rounded-lg">
              <Tv size={24} />
            </div>
            <span>MS <span className="text-brand-500">Tech</span></span>
          </div>
          <nav className="hidden md:flex gap-6 text-sm font-medium text-gray-300">
            <a href="#" className="hover:text-white transition-colors">Início</a>
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Contato</a>
          </nav>
          <a 
            href={`${whatsappUrl}?text=Quero%20meu%20teste%20gr%C3%A1tis`}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-brand-600 hover:bg-brand-700 text-white px-4 py-2 rounded-lg text-sm font-bold transition-colors"
          >
            Teste Grátis
          </a>
        </div>
      </header>

      <main>
        <Hero />
        <Features />
      </main>

      <footer className="bg-slate-950 py-12 border-t border-white/5">
        <div className="container mx-auto px-4 text-center">
           <div className="flex justify-center items-center gap-2 text-white font-bold text-xl mb-6">
            <div className="bg-brand-600 p-1.5 rounded-lg">
              <Tv size={24} />
            </div>
            <span>MS Tech</span>
          </div>
          <p className="text-gray-500 text-sm mb-4">
            © 2024 MS Tech. Todos os direitos reservados.
          </p>
          <p className="text-gray-600 text-xs max-w-lg mx-auto">
            Aviso Legal: Não hospedamos nenhum arquivo em nossos servidores. 
            Apenas fornecemos o serviço de agregação de links disponíveis na internet.
          </p>
        </div>
      </footer>

      <WhatsAppButton />
      <ChatBot />
    </div>
  );
}

export default App;