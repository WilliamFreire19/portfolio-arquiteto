import React from 'react';
import { NavLink } from 'react-router-dom';

export const About: React.FC = () => {
  return (
    <div className="bg-background-light dark:bg-background-dark min-h-screen">
      {/* Bio Section */}
      <section className="w-full max-w-[1280px] mx-auto px-6 py-12 lg:px-10 lg:py-20">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-center lg:gap-16">
          <div className="w-full lg:w-1/2 relative group">
            <div className="absolute -inset-4 bg-primary/10 dark:bg-primary/5 rounded-xl rotate-2 group-hover:rotate-1 transition-transform duration-500"></div>
            <div 
              className="w-full aspect-[4/5] lg:aspect-square bg-center bg-cover rounded-lg relative overflow-hidden shadow-xl"
              style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCCkZKYhUr531z762fBG9Dtng0fG0fWtTCKoBpojPQhdour2iQQBJZhdzlf44j4ATASjxo6WEEASlCsBxYPVlNc5j0zIGzFXXtarh8OoNRPygFpM7IS-stqPHrZ9cAtTn9o-gJ9FL_ZT4J_pN-2gdeE_Ivq3zjqfgggJUFGqSMa-4YBF-YlM_1trPobgQ4Vbq61OdbufZcLGmcIVimNABE4C_34M8PdpEm2PtdhJmQIGstVwp3XBPk0F7C5r73FD6lmn2dVM-JCIu4")' }}
            ></div>
          </div>
          
          <div className="flex flex-col gap-6 lg:w-1/2 lg:justify-center">
            <div className="flex flex-col gap-4 text-left">
              <div className="flex items-center gap-2">
                <span className="h-px w-8 bg-primary"></span>
                <span className="text-primary text-sm font-bold uppercase tracking-wider">Sobre a Arquiteta</span>
              </div>
              <h1 className="text-text-main dark:text-white text-4xl lg:text-5xl font-extrabold leading-[1.15] tracking-tight">
                Transformando espaços,<br/>
                <span className="text-primary">elevando experiências.</span>
              </h1>
              <p className="text-text-muted dark:text-gray-300 text-lg font-normal leading-relaxed mt-2">
                Olá, sou Elaine Silva. Sou arquiteta e urbanista apaixonada por criar ambientes que unem funcionalidade, estética e emoção. 
              </p>
              <p className="text-text-muted dark:text-gray-400 text-base font-normal leading-relaxed">
                Com mais de uma década de atuação, meu foco é traduzir a identidade de cada cliente em formas concretas e atemporais. Acredito que a arquitetura não é apenas sobre construir paredes, mas sobre moldar como as pessoas interagem e sentem o mundo ao seu redor.
              </p>
            </div>
            <div className="flex flex-wrap gap-4 mt-4">
              <NavLink to="/projects" className="flex items-center justify-center rounded-lg h-12 px-8 bg-primary hover:bg-blue-700 text-white text-base font-bold transition-all shadow-lg hover:shadow-primary/30">
                Ver Portfólio
              </NavLink>
            </div>
          </div>
        </div>
      </section>

      {/* Essence Grid */}
      <section className="w-full max-w-[1280px] mx-auto px-6 py-16 lg:px-10 lg:py-24">
        <div className="flex flex-col gap-16">
          <div className="flex flex-col items-center text-center gap-4 max-w-3xl mx-auto">
            <h2 className="text-text-main dark:text-white text-3xl lg:text-4xl font-bold tracking-tight">
              Nossa Essência
            </h2>
            <p className="text-text-muted dark:text-gray-300 text-lg leading-relaxed">
              Acreditamos que a arquitetura vai além da construção; é sobre criar cenários para a vida, onde cada detalhe conta uma história.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: 'architecture', title: 'Funcionalidade', desc: 'Projetos pensados para o dia a dia, otimizando fluxos e espaços sem sacrificar o conforto.' },
              { icon: 'foundation', title: 'Estética Atemporal', desc: 'Design que resiste ao tempo, com linhas puras, elegância minimalista e materiais nobres.' },
              { icon: 'eco', title: 'Sustentabilidade', desc: 'Respeito ao meio ambiente com soluções eficientes, iluminação natural e consumo consciente.' }
            ].map((feature, idx) => (
              <div key={idx} className="flex flex-col gap-4 p-6 rounded-2xl bg-white dark:bg-surface-dark shadow-sm border border-border-light dark:border-border-dark">
                <div className="size-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                  <span className="material-symbols-outlined">{feature.icon}</span>
                </div>
                <div>
                  <h3 className="text-text-main dark:text-white text-xl font-bold mb-2">{feature.title}</h3>
                  <p className="text-text-muted dark:text-gray-400 text-sm leading-relaxed">{feature.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="w-full bg-white dark:bg-gray-900/50 py-16 lg:py-24 border-t border-border-light dark:border-border-dark">
        <div className="max-w-[960px] mx-auto px-6 lg:px-10 flex flex-col gap-12">
          <div className="text-center">
            <h2 className="text-text-main dark:text-white text-3xl font-bold tracking-tight">Nossa Jornada</h2>
          </div>
          <div className="relative grid grid-cols-[60px_1fr] gap-x-4">
            {/* 2014 */}
            <div className="flex flex-col items-center">
              <div className="size-12 rounded-full bg-white dark:bg-surface-dark border-2 border-primary flex items-center justify-center z-10">
                <span className="material-symbols-outlined text-primary">trending_up</span>
              </div>
              <div className="w-0.5 bg-gray-200 dark:bg-gray-700 h-full grow my-2"></div>
            </div>
            <div className="flex flex-col pb-12 pt-1">
              <span className="text-primary font-bold text-sm tracking-wide">2014</span>
              <h3 className="text-text-main dark:text-white text-xl font-bold mt-1">Fundação do Escritório</h3>
              <p className="text-text-muted dark:text-gray-400 text-base mt-2">
                Início das atividades com foco em projetos residenciais de pequeno porte, estabelecendo uma base sólida de clientes e confiança.
              </p>
            </div>
            {/* 2019 */}
            <div className="flex flex-col items-center">
              <div className="w-0.5 bg-gray-200 dark:bg-gray-700 h-8 mb-2"></div>
              <div className="size-12 rounded-full bg-white dark:bg-surface-dark border-2 border-primary flex items-center justify-center z-10">
                <span className="material-symbols-outlined text-primary">emoji_events</span>
              </div>
              <div className="w-0.5 bg-gray-200 dark:bg-gray-700 h-full grow my-2"></div>
            </div>
            <div className="flex flex-col pb-12 pt-9">
              <span className="text-primary font-bold text-sm tracking-wide">2019</span>
              <h3 className="text-text-main dark:text-white text-xl font-bold mt-1">Prêmio IAB de Design</h3>
              <p className="text-text-muted dark:text-gray-400 text-base mt-2">
                Reconhecimento nacional pelo projeto "Casa Horizonte", premiado pela inovação em sustentabilidade e uso de materiais locais.
              </p>
            </div>
            {/* 2023 */}
            <div className="flex flex-col items-center">
              <div className="w-0.5 bg-gray-200 dark:bg-gray-700 h-8 mb-2"></div>
              <div className="size-12 rounded-full bg-white dark:bg-surface-dark border-2 border-primary flex items-center justify-center z-10">
                <span className="material-symbols-outlined text-primary">language</span>
              </div>
            </div>
            <div className="flex flex-col pt-9">
              <span className="text-primary font-bold text-sm tracking-wide">2023</span>
              <h3 className="text-text-main dark:text-white text-xl font-bold mt-1">Expansão Internacional</h3>
              <p className="text-text-muted dark:text-gray-400 text-base mt-2">
                Início de operações em Portugal e Espanha, levando a nossa identidade brasileira para o cenário europeu.
              </p>
            </div>
          </div>
        </div>
      </section>
      
      {/* Logos Strip */}
      <section className="w-full border-t border-border-light dark:border-border-dark bg-white dark:bg-surface-dark py-12">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
          <p className="text-center text-sm font-semibold text-gray-400 uppercase tracking-widest mb-8">Certificações e Associações</p>
          <div className="flex flex-wrap justify-center items-center gap-12 lg:gap-24 opacity-60 hover:opacity-100 transition-all duration-500">
            {['CAU/BR', 'IAB', 'LEED', 'AsBEA'].map((org, i) => (
              <div key={i} className="flex items-center gap-2">
                <span className="material-symbols-outlined text-4xl text-text-main dark:text-white">
                  {i === 0 ? 'verified_user' : i === 1 ? 'architecture' : i === 2 ? 'forest' : 'workspace_premium'}
                </span>
                <span className="font-bold text-xl text-text-main dark:text-white">{org}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};