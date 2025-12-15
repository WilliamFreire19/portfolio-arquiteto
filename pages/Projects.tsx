import React, { useState, useEffect } from 'react';
import { Project } from '../types';

const allProjects: Project[] = [
  {
    id: 1,
    title: "Casa da Mata",
    category: "Residencial",
    location: "São Paulo, SP",
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuA-Ud3pzUyOokh19YLvVW3Bkn7ZbrnhoaiBNECMVAt0BHaNCtGr781pgRE0JwhzIaLfF8HTgkFXXGZDhdqeu9A0-k_oO6l99BdYTp-m6CayFTkAK2QLypc9IzojWgUm6LkZUslWZQoNHFr0-rpKxsLiSwpuFyAe8i6nAu3MxIg1rwKWzaHYgTKG1iCVFwWwrEgKtnrqghxmlPRSt0klevOJP4ZRfcMVtjmbIrob1bC97e5ogJS6FL0TWrw1FG18UeYyakoZNo4nHBs",
    size: 'normal',
    description: "Uma residência integrada à natureza, utilizando materiais sustentáveis e grandes vãos de vidro para maximizar a entrada de luz natural. O projeto respeita a topografia original do terreno, elevando a estrutura principal para preservar a vegetação nativa.",
    year: "2023",
    area: "450m²",
    client: "Família Silva"
  },
  {
    id: 2,
    title: "Nexus Office",
    category: "Comercial",
    location: "Rio de Janeiro, RJ",
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuAP_yJh9I4KtVRlRyXv5-cmKPP2qO_Rzaat2zbYXTDssZn9xKpPWdUeTQDwDfrc6_FDxsSHh3vv41abV_vCDKbG_YLJKOadL4_MXB85a6V5oSheIpInLwMfbipKODJ26kffVCJHSrnmhEugU9Kz5Qcbfpr12r28eaxmq_ggmcsuVZDZ6c8x5p8fNCpcTC-t6nxaYcUh3vgQDPmI4lmw7U3xBoOjeCKCNJ7h5vCjDTMPxysfOGnSVuHbZAmPRXsu5GibfOWjw6RGZkw",
    size: 'normal',
    description: "Edifício corporativo de alto padrão focado em tecnologia e inovação. Espaços colaborativos, certificação LEED Gold e fachada inteligente que responde à incidência solar para otimizar o conforto térmico.",
    year: "2022",
    area: "12.000m²",
    client: "Nexus Corp"
  },
  {
    id: 3,
    title: "Apartamento Aurora",
    category: "Interiores",
    location: "Curitiba, PR",
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuD6hyTKFuvVxfGnz-l_w-6So7dGQLpQ24xCq71PzTKzPQo1pkSJcLNNURz-HT2Sro2bsGH20MTSXUE-RVraX1U9Fg0DJy9PVDJy9RfXMcXOOhxJbbl15EhZq9eanTUuEgCOBc0VVH1RHsL06OHHpcCzCLtwjM6C4EWsU9ryMgIaBbkTekiw34I68coKuVyoY7T-XptPbIYKNO4gF2wj74mIVaG7aDF-el-gKN08yfdGtsFIa4GZBUMZ_yT0S3pVy8NsM9q0K3Z8c8s",
    size: 'normal',
    description: "Reforma completa de apartamento focada no minimalismo quente. Uso extensivo de madeira carvalho, pedras naturais e iluminação indireta para criar uma atmosfera acolhedora e sofisticada.",
    year: "2024",
    area: "180m²",
    client: "Privado"
  },
  {
    id: 4,
    title: "Villa Oceânica",
    category: "Residencial",
    location: "Florianópolis, SC",
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuCuebSePQgpXhUB7UjxLCXz4hUnko_OzWqK2rb-pPnhuxGGyoKbvWLuzvZLs_a0zsh_w1Ds1zbft6S-z3UjFtsn3PNhpuGMWJivTRZ23CVbm2jpNeZWYbjMM0s-nWfVEkdDKNr3hAl1dmaoLTRbN2voFUbZBnawyAi-g796P_aq4HTs667e5N-tC6tL-8M7uVxO7Qj7Kq3uI7AZUGABOZ0rXAPTkb10KTus8aC-HF_77z9lx-wihQ31i0OcO2_UQ2NeSTb2_b10xx0",
    size: 'normal',
    description: "Casa de veraneio projetada para borrar as linhas entre interior e exterior. Grandes portas de correr conectam a área social ao deck da piscina, com vista panorâmica para o mar.",
    year: "2023",
    area: "600m²",
    client: "Privado"
  },
  {
    id: 5,
    title: "Centro Cultural Veredas",
    category: "Institucional",
    location: "Brasília, DF",
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuAkDYilkn1ySyQxciY4DxolW9BLX6vqnoqsIrhBgQJWISCxTHs67D4DI8epz5i8kw7HjA3x7mjfkCVroKLsJjMUVuSKCrNuqK9Relxc83JDZgFWjKf0EOpUY2A0zG4A_3Sn8tdvk0iy6JjBO1Vk2dViaSNyv_qfH1WnGxUGbFMc8VGqgaN4GK2FjMzYsL6lLIAf6gnN2B89oi8sGZmoRq-DF9ODanPEfu4i25ZQY74GwLa-KDByyupX2yVMxYEpCztbbqin4oru20w",
    size: 'normal',
    description: "Espaço público destinado à arte e educação. Estrutura em concreto aparente e brises metálicos. O projeto inclui biblioteca, auditório e galerias de exposição.",
    year: "2021",
    area: "3.500m²",
    client: "Governo do DF"
  },
  {
    id: 6,
    title: "Loft Industrial",
    category: "Interiores",
    location: "Belo Horizonte, MG",
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuCHwwmwjQGTEQsAei0LoP-7ZMFZMMVd7S3931QOb1_sDYz0CB5PjD7DGtB5EVuj-seeeR82hhR_OkqnJTQ_A1Yp4OTam0oD1suDFCcKs747mNuhMyuX0fkJjTA5CQAurNe4X4zJfh7ew99L5efnAaG44oTuEaU0o5LJ78PY0DF25FReu1Xvw-hyhjfCrUzONNsjAXN1P_MPjwKVCoTtj0O44sDGh7kG-vlbWud7gec7U82ybZRX80wVlxK4XaPVMElEm4OYrOt6Gko",
    size: 'normal',
    description: "Conversão de antigo galpão em loft residencial. Manutenção das características originais como tijolos aparentes e tubulação exposta, combinadas com mobiliário contemporâneo.",
    year: "2023",
    area: "120m²",
    client: "João M."
  }
];

export const Projects: React.FC = () => {
  const [filter, setFilter] = useState('Todos');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const filteredProjects = filter === 'Todos' 
    ? allProjects 
    : allProjects.filter(p => p.category === filter);

  // Close modal on escape key
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, []);

  return (
    <div className="bg-background-light dark:bg-background-dark min-h-screen">
      {/* Hero Section */}
      <section className="relative mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-2xl bg-surface-dark">
          <div className="absolute inset-0 z-0">
            <div 
              className="h-full w-full bg-cover bg-center" 
              style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAwNsLnEOYSFcsj3z9eUOb9l0x4tciYriNstHxZMDAILNAcrbdXrMxh7pb-ZUTEGANuotm1ockH_GR1WS-hOR5wlLZyca8xZUUxTlS5je2YUu3y5tyzS-QMlOLAspNbT3N6JOAf3gC3_QhGLGRPEex4HIoRF2bRJ-_svJKUJlPh6plecEOb4Pt89Yz0A0D7u7zMbWAkztr15P5qCR8uUUirWD30Bsr5j8k4039BNr1e4byqKrQ7qFCjEsRt4CgVdpKxV0jmD9dXYpo")' }}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent"></div>
          </div>
          <div className="relative z-10 flex min-h-[400px] flex-col justify-center px-6 py-16 sm:px-12 lg:px-20">
            <div className="max-w-2xl animate-fade-in-up">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-sm font-medium text-white backdrop-blur-sm border border-white/20">
                <span className="material-symbols-outlined text-sm">award_star</span>
                <span>Arquitetura Premiada</span>
              </div>
              <h1 className="font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl leading-tight mb-6">
                Projetando o futuro do seu estilo de vida
              </h1>
              <p className="mb-8 text-lg font-light text-gray-200 sm:text-xl leading-relaxed max-w-lg">
                Transformamos espaços em experiências. Uma fusão entre funcionalidade e estética contemporânea para projetos residenciais e comerciais.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-10 bg-background-light dark:bg-background-dark">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {[
              { icon: 'domain', val: '150+', label: 'Projetos Entregues' },
              { icon: 'trophy', val: '24', label: 'Prêmios Internacionais' },
              { icon: 'calendar_month', val: '15', label: 'Anos de Experiência' },
              { icon: 'sentiment_satisfied', val: '100%', label: 'Clientes Satisfeitos' },
            ].map((stat, idx) => (
              <div key={idx} className="flex flex-col gap-1 rounded-xl bg-white dark:bg-surface-dark p-6 border border-gray-100 dark:border-gray-800 shadow-sm">
                <div className="text-primary mb-2">
                  <span className="material-symbols-outlined text-3xl">{stat.icon}</span>
                </div>
                <p className="text-3xl font-bold text-text-main dark:text-white">{stat.val}</p>
                <p className="text-sm font-medium text-text-muted dark:text-gray-400">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Portfolio Grid */}
      <section className="py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="max-w-xl">
              <h2 className="text-3xl font-black tracking-tight text-text-main dark:text-white sm:text-4xl mb-3">
                Projetos Selecionados
              </h2>
              <p className="text-lg text-text-muted dark:text-gray-400">
                Explore nossa galeria de obras residenciais, comerciais e de interiores que redefinem o conceito de viver bem.
              </p>
            </div>
            
            <div className="flex flex-wrap gap-2">
              {['Todos', 'Residencial', 'Comercial', 'Interiores'].map(cat => (
                <button
                  key={cat}
                  onClick={() => setFilter(cat)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                    filter === cat
                    ? 'bg-text-main text-white dark:bg-white dark:text-black'
                    : 'bg-gray-200 dark:bg-gray-800 text-text-main dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-700'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
            {filteredProjects.map((project) => (
              <div 
                key={project.id} 
                onClick={() => setSelectedProject(project)}
                className="group relative break-inside-avoid overflow-hidden rounded-xl bg-white dark:bg-surface-dark shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer"
              >
                <div className="relative overflow-hidden">
                  <img 
                    src={project.imageUrl} 
                    alt={project.title} 
                    className="w-full h-auto object-cover transform group-hover:scale-105 transition-transform duration-500" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                    <button className="rounded-full bg-white text-black p-3 shadow-lg transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                      <span className="material-symbols-outlined">visibility</span>
                    </button>
                  </div>
                </div>
                <div className="p-5">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-primary">{project.category}</span>
                    <span className="text-xs text-text-muted dark:text-gray-400 flex items-center gap-1">
                      <span className="material-symbols-outlined text-sm">location_on</span>
                      {project.location}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-text-main dark:text-white group-hover:text-primary transition-colors">{project.title}</h3>
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-12 flex justify-center">
            <button className="flex h-12 items-center gap-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-transparent px-8 text-base font-bold text-text-main dark:text-white hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
              <span>Carregar Mais Projetos</span>
              <span className="material-symbols-outlined">expand_more</span>
            </button>
          </div>
        </div>
      </section>

      {/* Project Detail Modal */}
      {selectedProject && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm" onClick={() => setSelectedProject(null)}>
          <div 
            className="bg-white dark:bg-surface-dark w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl shadow-2xl animate-fade-in-up relative" 
            onClick={(e) => e.stopPropagation()}
          >
            <button 
              className="absolute top-4 right-4 z-10 bg-black/50 text-white rounded-full p-2 hover:bg-black/70 transition-colors"
              onClick={() => setSelectedProject(null)}
            >
              <span className="material-symbols-outlined">close</span>
            </button>
            
            <div className="relative h-[40vh] md:h-[50vh] w-full">
              <img 
                src={selectedProject.imageUrl} 
                alt={selectedProject.title} 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
              <div className="absolute bottom-0 left-0 p-8">
                <span className="bg-primary px-3 py-1 rounded text-white text-xs font-bold uppercase tracking-wider mb-3 inline-block">
                  {selectedProject.category}
                </span>
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-2">{selectedProject.title}</h2>
                <div className="flex items-center text-white/80 gap-1 text-sm">
                  <span className="material-symbols-outlined text-sm">location_on</span>
                  {selectedProject.location}
                </div>
              </div>
            </div>

            <div className="p-8 grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="md:col-span-2 space-y-6">
                <div>
                  <h3 className="text-xl font-bold text-text-main dark:text-white mb-3">Sobre o Projeto</h3>
                  <p className="text-text-muted dark:text-gray-300 leading-relaxed text-lg">
                    {selectedProject.description || "Descrição detalhada do projeto indisponível no momento."}
                  </p>
                </div>
                <div className="flex gap-4">
                  <div className="flex-1 bg-background-light dark:bg-background-dark p-4 rounded-xl">
                    <span className="block text-primary font-bold text-2xl mb-1">Conceito</span>
                    <p className="text-sm text-text-muted">Integração e Conforto</p>
                  </div>
                  <div className="flex-1 bg-background-light dark:bg-background-dark p-4 rounded-xl">
                    <span className="block text-primary font-bold text-2xl mb-1">Status</span>
                    <p className="text-sm text-text-muted">Entregue</p>
                  </div>
                </div>
              </div>

              <div className="md:col-span-1 space-y-6">
                <div className="bg-background-light dark:bg-background-dark p-6 rounded-xl border border-border-light dark:border-border-dark">
                  <h4 className="font-bold text-text-main dark:text-white mb-4 border-b border-gray-200 dark:border-gray-700 pb-2">Ficha Técnica</h4>
                  <ul className="space-y-4">
                    <li className="flex flex-col">
                      <span className="text-xs text-text-muted uppercase tracking-wider">Ano</span>
                      <span className="font-medium text-text-main dark:text-white">{selectedProject.year || "2023"}</span>
                    </li>
                    <li className="flex flex-col">
                      <span className="text-xs text-text-muted uppercase tracking-wider">Área</span>
                      <span className="font-medium text-text-main dark:text-white">{selectedProject.area || "N/A"}</span>
                    </li>
                    <li className="flex flex-col">
                      <span className="text-xs text-text-muted uppercase tracking-wider">Cliente</span>
                      <span className="font-medium text-text-main dark:text-white">{selectedProject.client || "Confidencial"}</span>
                    </li>
                  </ul>
                </div>
                <button 
                  onClick={() => {
                    setSelectedProject(null);
                    window.location.hash = '#/contact';
                  }}
                  className="w-full py-4 bg-primary hover:bg-blue-700 text-white font-bold rounded-xl shadow-lg transition-colors flex items-center justify-center gap-2"
                >
                  <span>Quero um projeto similar</span>
                  <span className="material-symbols-outlined">arrow_forward</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};