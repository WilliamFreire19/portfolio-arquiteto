import React, { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { Service } from '../types';

const servicesData: Service[] = [
  { 
    id: 1,
    icon: 'chair', 
    title: 'Design de Interiores', 
    description: 'Harmonização de estética e funcionalidade para ambientes residenciais e comerciais, criando espaços que refletem sua personalidade.',
    fullDescription: "Nosso serviço de Design de Interiores vai muito além da decoração. Analisamos fluxos, ergonomia e a psicologia do ambiente para transformar espaços vazios em lugares cheios de vida e propósito.",
    details: [
      "Layout e zoneamento de ambientes",
      "Especificação de mobiliário solto e planejado",
      "Projeto luminotécnico detalhado",
      "Seleção de acabamentos, cores e texturas",
      "Produção final e decoração"
    ]
  },
  { 
    id: 2,
    icon: 'architecture', 
    title: 'Planejamento Arquitetônico', 
    description: 'Projetos completos e detalhados, desde o estudo preliminar e planta baixa até a aprovação final nos órgãos competentes.',
    fullDescription: "Desenvolvemos edificações do zero, aliando forma, função e técnica. Seja uma residência unifamiliar ou um complexo comercial, nosso foco é a qualidade espacial e a integração com o entorno.",
    details: [
      "Estudo de viabilidade legal e física",
      "Anteprojeto e maquete eletrônica 3D",
      "Projeto legal para aprovação na prefeitura",
      "Detalhamento construtivo",
      "Compatibilização de projetos complementares"
    ]
  },
  { 
    id: 3,
    icon: 'stylus', 
    title: 'Consultoria Especializada', 
    description: 'Análise de viabilidade técnica, escolha de materiais e orientação especializada para embasar suas decisões de investimento.',
    fullDescription: "Ideal para quem precisa de direcionamento rápido e assertivo. Resolvemos dúvidas pontuais e oferecemos soluções criativas sem a necessidade de um projeto completo.",
    details: [
      "Visita técnica ao imóvel",
      "Avaliação de potencial construtivo",
      "Ajuda na escolha de terreno ou imóvel",
      "Sugestões de layout e melhorias rápidas",
      "Relatório técnico com recomendações"
    ]
  },
  { 
    id: 4,
    icon: 'engineering', 
    title: 'Gestão de Obras', 
    description: 'Acompanhamento técnico rigoroso para garantir a fidelidade à execução do projeto, controle de prazos e qualidade.',
    fullDescription: "Tiramos o peso da obra das suas costas. Gerenciamos equipes, cronogramas e fornecedores para garantir que o projeto seja executado com perfeição, dentro do prazo e orçamento.",
    details: [
      "Cronograma físico-financeiro",
      "Cotação e gestão de fornecedores",
      "Visitas técnicas semanais",
      "Relatórios de acompanhamento",
      "Controle de qualidade de execução"
    ]
  }
];

export const Services: React.FC = () => {
  const [selectedService, setSelectedService] = useState<Service | null>(null);

  // Close modal on escape key
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedService(null);
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, []);

  return (
    <div className="bg-background-light dark:bg-background-dark min-h-screen">
      {/* Hero */}
      <section className="w-full max-w-[1440px] px-4 md:px-40 py-5 mx-auto">
        <div className="flex flex-col max-w-[960px] mx-auto w-full">
          <div className="@container">
            <div className="@[480px]:p-4">
              <div 
                className="flex min-h-[480px] flex-col gap-6 bg-cover bg-center bg-no-repeat @[480px]:gap-8 rounded-xl items-center justify-center p-8 relative overflow-hidden group"
                style={{ backgroundImage: 'linear-gradient(rgba(0, 0, 0, 0.4) 0%, rgba(0, 0, 0, 0.6) 100%), url("https://lh3.googleusercontent.com/aida-public/AB6AXuDPwd-zS9NYa6EHS6DVILIRDIeIYoh7foeSAjVylpEccVFUXDDQtEoLEJ1iWjZX17SiZd6UMyUW0wsfXy-aOFrF6GSCghUMGESojpkXwfB-9xua-YKYpOAJc9RqxCMQmYgp__gQ7XSVrmrFyGp7AsXydqcCOzeD7viE7S6CLVFo9hv3CieFHfJ5vkvbrSehZxdJZKsshIfbWQIwbUBG8MLb1D1cOTwrEwmIQRuZ0TEXm8tIdLqrKdaVf63exnmTV_T167kNFvxsen8")' }}
              >
                <div className="flex flex-col gap-4 text-center z-10 max-w-2xl">
                  <h1 className="text-white text-4xl font-black leading-tight tracking-[-0.033em] @[480px]:text-5xl drop-shadow-lg">
                    Nossos Serviços
                  </h1>
                  <h2 className="text-gray-100 text-base font-medium leading-relaxed @[480px]:text-lg">
                    Transformando Espaços, Elevando Vidas. Conheça as soluções completas que oferecemos para materializar seus sonhos com excelência e precisão.
                  </h2>
                </div>
                <NavLink to="/contact" className="z-10 flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-6 bg-primary hover:bg-blue-600 transition-all text-white text-base font-bold leading-normal tracking-[0.015em] shadow-lg hover:shadow-xl hover:-translate-y-0.5">
                  Agendar Consultoria
                </NavLink>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="w-full max-w-[1440px] px-4 md:px-40 py-5 mx-auto">
        <div className="flex flex-col max-w-[960px] mx-auto w-full">
          <div className="flex flex-col gap-10 px-4 py-10">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 border-b border-border-light dark:border-border-dark pb-8">
              <div className="flex flex-col gap-4 max-w-[600px]">
                <h1 className="text-text-main dark:text-white tracking-light text-[32px] font-bold leading-tight md:text-4xl">
                  O Que Oferecemos
                </h1>
                <p className="text-text-muted dark:text-gray-400 text-base font-normal leading-normal">
                  Soluções integradas para cada etapa da sua obra, do conceito à entrega das chaves, focadas em design, funcionalidade e bem-estar.
                </p>
              </div>
              <NavLink to="/projects" className="flex items-center gap-2 text-primary font-bold text-sm hover:underline">
                Ver Portfolio Completo <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </NavLink>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-6 p-0">
              {servicesData.map((service) => (
                <div 
                  key={service.id} 
                  className="flex flex-1 gap-5 rounded-xl border border-border-light dark:border-border-dark bg-white dark:bg-surface-dark p-6 flex-col hover:shadow-lg hover:border-primary/50 transition-all duration-300 group cursor-pointer"
                  onClick={() => setSelectedService(service)}
                >
                  <div className="size-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                    <span className="material-symbols-outlined !text-3xl">{service.icon}</span>
                  </div>
                  <div className="flex flex-col gap-2">
                    <h2 className="text-text-main dark:text-white text-xl font-bold leading-tight">{service.title}</h2>
                    <p className="text-text-muted dark:text-gray-400 text-sm font-normal leading-relaxed">{service.description}</p>
                  </div>
                  <button className="mt-2 text-sm font-bold text-primary group-hover:underline text-left">Saiba mais</button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Process Timeline */}
      <section className="w-full bg-white dark:bg-gray-900/50 py-10">
        <div className="max-w-[1440px] px-4 md:px-40 mx-auto w-full flex justify-center">
          <div className="flex flex-col max-w-[960px] flex-1">
            <div className="px-4 mb-8 text-center md:text-left">
              <h2 className="text-text-main dark:text-white text-3xl font-bold mb-2">Como Trabalhamos</h2>
              <p className="text-text-muted dark:text-gray-400">Um processo transparente e estruturado em 4 passos.</p>
            </div>
            
            <div className="grid grid-cols-[48px_1fr] gap-x-4 px-4">
              {[
                { step: 'Passo 1', title: 'Briefing Inicial', icon: 'chat', desc: 'Reunião para entender suas necessidades, estilo de vida e objetivos. Definimos o escopo e as premissas do projeto.' },
                { step: 'Passo 2', title: 'Anteprojeto', icon: 'design_services', desc: 'Apresentação de layouts, volumetria e conceitos estéticos. É a fase de visualização e ajustes iniciais.' },
                { step: 'Passo 3', title: 'Projeto Executivo', icon: 'floor', desc: 'Detalhamento técnico completo para obra, incluindo plantas elétricas, hidráulicas, marcenaria e acabamentos.' },
                { step: 'Passo 4', title: 'Acompanhamento', icon: 'visibility', desc: 'Visitas técnicas e suporte durante a execução da obra para assegurar que tudo saia conforme o planejado.' }
              ].map((item, idx, arr) => (
                <React.Fragment key={idx}>
                  <div className="flex flex-col items-center gap-1 pt-1">
                    {idx > 0 && <div className="w-[2px] bg-gray-200 dark:bg-gray-700 h-4"></div>}
                    <div className="size-12 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0 z-10">
                      <span className="material-symbols-outlined">{item.icon}</span>
                    </div>
                    {idx < arr.length - 1 && <div className="w-[2px] bg-gray-200 dark:bg-gray-700 h-full grow min-h-[40px]"></div>}
                  </div>
                  <div className={`flex flex-1 flex-col py-2 ${idx < arr.length - 1 ? 'pb-8' : ''}`}>
                    <p className="text-primary text-sm font-bold uppercase tracking-wider mb-1">{item.step}</p>
                    <h3 className="text-text-main dark:text-white text-lg font-bold leading-normal">{item.title}</h3>
                    <p className="text-text-muted dark:text-gray-400 text-base font-normal leading-normal mt-1">{item.desc}</p>
                  </div>
                </React.Fragment>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="w-full max-w-[1440px] px-4 md:px-40 py-5 mb-10 mx-auto">
        <div className="flex flex-col max-w-[960px] mx-auto w-full">
          <div className="flex flex-col justify-center items-center gap-8 px-6 py-16 bg-gradient-to-br from-white to-gray-100 dark:from-surface-dark dark:to-background-dark rounded-2xl shadow-sm border border-border-light dark:border-border-dark text-center">
            <div className="flex flex-col gap-4 max-w-2xl">
              <h1 className="text-text-main dark:text-white text-3xl font-black leading-tight">
                Pronto para iniciar seu projeto?
              </h1>
              <p className="text-text-muted dark:text-gray-300 text-lg font-normal leading-relaxed">
                Entre em contato hoje mesmo para transformar sua visão em realidade. Vamos criar algo extraordinário juntos.
              </p>
            </div>
            <div className="flex flex-wrap gap-4 justify-center w-full">
              <NavLink to="/contact" className="flex min-w-[160px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-8 bg-primary hover:bg-primary/90 transition-colors text-white text-base font-bold leading-normal shadow-md">
                Fale Conosco
              </NavLink>
              <NavLink to="/projects" className="flex min-w-[160px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-8 bg-transparent border border-gray-300 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors text-text-main dark:text-white text-base font-bold leading-normal">
                Ver Portfolio
              </NavLink>
            </div>
          </div>
        </div>
      </section>

      {/* Service Detail Modal */}
      {selectedService && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm" onClick={() => setSelectedService(null)}>
          <div 
            className="bg-white dark:bg-surface-dark w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl shadow-2xl animate-fade-in-up relative p-8" 
            onClick={(e) => e.stopPropagation()}
          >
            <button 
              className="absolute top-4 right-4 z-10 text-gray-500 hover:text-black dark:hover:text-white transition-colors"
              onClick={() => setSelectedService(null)}
            >
              <span className="material-symbols-outlined text-3xl">close</span>
            </button>
            
            <div className="flex items-center gap-4 mb-6">
              <div className="size-16 rounded-2xl bg-primary/10 flex items-center justify-center text-primary">
                <span className="material-symbols-outlined text-4xl">{selectedService.icon}</span>
              </div>
              <div>
                <span className="text-primary font-bold uppercase tracking-wider text-xs">Serviço Especializado</span>
                <h2 className="text-2xl md:text-3xl font-bold text-text-main dark:text-white">{selectedService.title}</h2>
              </div>
            </div>

            <div className="space-y-6">
              <p className="text-lg text-text-muted dark:text-gray-300 leading-relaxed">
                {selectedService.fullDescription}
              </p>

              <div className="bg-background-light dark:bg-background-dark p-6 rounded-xl border border-border-light dark:border-border-dark">
                <h4 className="font-bold text-text-main dark:text-white mb-4">O que está incluso:</h4>
                <ul className="space-y-3">
                  {selectedService.details?.map((detail, i) => (
                    <li key={i} className="flex items-start gap-3 text-text-muted dark:text-gray-400">
                      <span className="material-symbols-outlined text-green-500 text-xl shrink-0">check_circle</span>
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex gap-4 pt-4">
                <NavLink 
                  to="/contact" 
                  className="flex-1 h-12 flex items-center justify-center bg-primary hover:bg-blue-700 text-white font-bold rounded-lg transition-all shadow-lg shadow-primary/20"
                >
                  Solicitar Orçamento
                </NavLink>
                <button 
                  onClick={() => setSelectedService(null)}
                  className="px-6 h-12 flex items-center justify-center border border-gray-300 dark:border-gray-600 text-text-main dark:text-white font-bold rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                >
                  Fechar
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};