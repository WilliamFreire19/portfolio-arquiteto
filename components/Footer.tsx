import React from 'react';
import { NavLink } from 'react-router-dom';

export const Footer: React.FC = () => {
  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Obrigado por se inscrever! Em breve você receberá nossas novidades.");
    (e.target as HTMLFormElement).reset();
  };

  return (
    <footer className="bg-background-dark text-white pt-16 pb-8 border-t border-gray-800">
      <div className="px-6 lg:px-40 max-w-[1440px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2 text-white">
              <span className="material-symbols-outlined text-3xl text-primary">architecture</span>
              <span className="font-bold text-xl">ARQUITETA ELAINE</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
              Criando arquitetura atemporal que eleva a experiência humana através do design inovador e sustentável.
            </p>
          </div>

          {/* Links */}
          <div className="flex flex-col gap-4">
            <h4 className="font-bold text-lg">Menu</h4>
            <div className="flex flex-col gap-2">
              <NavLink to="/projects" className="text-gray-400 hover:text-white transition-colors text-sm">Projetos</NavLink>
              <NavLink to="/about" className="text-gray-400 hover:text-white transition-colors text-sm">Sobre</NavLink>
              <NavLink to="/services" className="text-gray-400 hover:text-white transition-colors text-sm">Serviços</NavLink>
              <NavLink to="/contact" className="text-gray-400 hover:text-white transition-colors text-sm">Contato</NavLink>
            </div>
          </div>

          {/* Contact */}
          <div className="flex flex-col gap-4">
            <h4 className="font-bold text-lg">Contato</h4>
            <div className="flex flex-col gap-3 text-sm text-gray-400">
              <p className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary text-base">location_on</span>
                Av. Paulista, 1000 - São Paulo, SP
              </p>
              <p className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary text-base">phone</span>
                (91) 99188-3384
              </p>
              <p className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary text-base">mail</span>
                contato@elainearq.com
              </p>
            </div>
          </div>

          {/* Newsletter */}
          <div className="flex flex-col gap-4">
            <h4 className="font-bold text-lg">Newsletter</h4>
            <p className="text-gray-400 text-sm">Receba novidades e inspirações de design.</p>
            <form className="flex gap-2" onSubmit={handleNewsletter}>
              <input 
                className="w-full bg-gray-800 border-none rounded px-3 py-2 text-sm text-white focus:ring-1 focus:ring-primary placeholder-gray-500" 
                placeholder="Seu email" 
                type="email" 
                required
              />
              <button className="bg-primary rounded px-3 py-2 text-white hover:bg-blue-600 transition-colors" type="submit">
                <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">© 2024 Arquiteta Elaine. Todos os direitos reservados.</p>
          <div className="flex gap-4">
            <a href="#" onClick={(e) => e.preventDefault()} className="text-gray-500 hover:text-white transition-colors text-sm">Instagram</a>
            <a href="#" onClick={(e) => e.preventDefault()} className="text-gray-500 hover:text-white transition-colors text-sm">LinkedIn</a>
            <a href="#" onClick={(e) => e.preventDefault()} className="text-gray-500 hover:text-white transition-colors text-sm">Pinterest</a>
          </div>
        </div>
      </div>
    </footer>
  );
};