import React from 'react';
import { NavLink } from 'react-router-dom';
import { Project } from '../types';

const featuredProjects: Project[] = [
  {
    id: 1,
    title: "Torre Horizonte",
    category: "Comercial",
    location: "São Paulo, SP",
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuBBqcwdqu7vtB3gbNoAALa04RwoeOZHlPX4sa-_331BRZTNp3F12m8J8u4J5aHwlm6Bo5P2QFTaXp704fTrxCXmg84amhK_UsmKkst-oa16rz-Es-sYp968eb62VCcIDL2UIxcivdsyVD0NGOB6YNW8TCJZb-8dgQCD4sOTwp6hVUwfFA22fZK1TOuAcP1a-j1hMQhHjesEPTQ1OJUhJqb7gcCrJkfumQolXKaKmxGZnEqB9396NM-HMk7vkbdKY3Zhaaca0oYJ_c8",
    size: 'tall'
  },
  {
    id: 2,
    title: "Casa de Vidro",
    category: "Residencial",
    location: "Curitiba, PR",
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuDFeXzicHP4ZsK2rQ40ehqFlAhfoC1eY6iQuAxtUSDpRzCQ5-MUtudtvnoPDJG5XW2BZzbD2BxcIvjiZBWakhsXBBvcHnkel-zzsLfyw04ha2TVh1BGetQAqpZpy373eAiyo67ocy1ri0y-icbUlpWDxoLBtS4HLJXQpXRoovPESaf2nSauNgSOtWcaENkA-rD0-jylfQiGG7gM0z2Rdc8P4Gip8BvmNg3EhlsqzqlvdcE4KzzEbJ7JEGQR9yKsThGNnVFTIxh6bWw",
    size: 'wide'
  },
  {
    id: 3,
    title: "Loft Minimalista",
    category: "Interiores",
    location: "Belo Horizonte, MG",
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuCsd0e39x0y1XeDHGkd_2iNE32SZMY3xnvON2_VTSwJ3zm7GXZrxPj8LbX93VN6aaDaWef7OoXsiUIPhGsHmb5Gnk219PwF9YrTvzdyFAkQX-ZaCd9scikTfdoY_A4D21HgsunJtT0mG1iqx0s7LzZ2QhfjSSidtX9WVdXxf_m0Pv5K4LR8NiBm3MXLBctNWq3Y2L1dmUyV1MCP7TAjnOreRaUqhXjzsxtbbZFoFV6hKGMb2BOxzeNEr0b0CBrK3w-ceucBtrzA30I",
    size: 'normal'
  },
  {
    id: 4,
    title: "Biblioteca Central",
    category: "Público",
    location: "Rio de Janeiro, RJ",
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuC2E6G1L2h_LX2hyAVGnK2X-zA2QaJMgudo7J8G9xyBMypj_avpcBu9s3rQclEF1JreCwpP2tObZlg3Yk-L7MEx3Eu3a-Fve-NZu3qQ4RbbXSlDEka_BB9Y7Vif1o4QLuvE-Jea9DyykSh4lAtQw4zYbJq2gjvRV8TgWuBNnxnR5E6nzYC30Vi6H-NVUS8UQKFjNz2uql2VOpP_oKqc2X8qGs75zWIZVBDnwXGFtCEVeRcT62g29ZxQUdVqEksplE0imekfSq5nPio",
    size: 'normal'
  }
];

export const Home: React.FC = () => {
  return (
    <>
      {/* Hero Section */}
      <section className="relative flex min-h-[85vh] w-full flex-col justify-center overflow-hidden">
        <div 
          className="absolute inset-0 z-0 bg-cover bg-center"
          style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuALAVfxT7awZ_PZH_nBP0y9WHvULBCLkczdqmB1H0j0nL5ElZ_XaTGLAlmzGRGs6-DrIMUddinRlXAFg9fGMG6CsnIgYyOtooDv4cwBXX2PaqnQVBjjzPMIjSRvDV64y7pTPARVU3K_b1i9xNoG2DiaSf1ATqAtaTOz246M6jIzqQNzbZmrt2hE8FRUZSoIdEjnPxd13QSjEIVn8GBLXTjnMqj993BQ3LdDi-jSJcTSQoKeoJQtCPkLtjyWt8sTHvCPHkV0OnSGXyU")' }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/30 dark:from-black/80 dark:to-black/50" />
        </div>
        
        <div className="relative z-10 flex h-full flex-col justify-center px-6 py-20 lg:px-40 max-w-[1600px] mx-auto w-full">
          <div className="flex max-w-[800px] flex-col gap-6 animate-fade-in-up">
            <h1 className="text-white text-5xl font-black leading-[1.1] tracking-[-0.033em] md:text-7xl lg:text-[5.5rem]">
              Projetando Espaços,<br /> Criando Memórias.
            </h1>
            <h2 className="text-gray-200 text-lg font-light leading-relaxed md:text-xl md:max-w-2xl">
              Uma introdução deslumbrante à excelência arquitetônica moderna. Transformamos visões em realidades tangíveis e sustentáveis.
            </h2>
            <div className="mt-4 flex flex-col gap-4 sm:flex-row">
              <NavLink to="/projects" className="flex h-14 min-w-[160px] cursor-pointer items-center justify-center rounded-full bg-primary px-8 text-white text-base font-bold tracking-wide hover:bg-blue-600 hover:scale-105 transition-all duration-300 shadow-xl shadow-blue-900/20">
                Explorar Portfólio
              </NavLink>
              <NavLink to="/about" className="flex h-14 min-w-[160px] cursor-pointer items-center justify-center rounded-full border border-white/30 bg-white/10 px-8 text-white text-base font-bold tracking-wide backdrop-blur-sm hover:bg-white/20 transition-all duration-300">
                Nossa Filosofia
              </NavLink>
            </div>
          </div>
        </div>
        
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce text-white/70">
          <span className="material-symbols-outlined text-4xl">keyboard_arrow_down</span>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="py-20 px-6 lg:px-40 bg-white dark:bg-background-dark">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col gap-12 lg:flex-row lg:items-center lg:gap-20">
            <div className="relative w-full lg:w-1/2">
              <div className="aspect-[4/5] w-full overflow-hidden rounded-2xl shadow-2xl">
                <div 
                  className="h-full w-full bg-cover bg-center transition-transform duration-700 hover:scale-110"
                  style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCmUghUPdy-aQnHbdoBMvq7ZTwoy3SV19zlyMI3fVzMjnp1bGIL2ZqK98sdl5K8SiqfojIW2Rguk5RqU7KcF4O8DoXe3hzDwYibvTVg5KhYvgVBjit26Q6W1KvzWjHY0V1Nrak8kzPd7jdcboqhrbVvB3yA5v-h2wjgrpRVaLBlFEzPmksI16WwIqMGL55FXiJmMX6AS9aOZ2p0dxyHpJAFhtgs3ywnCJCYPzf2e1b6kVfM3Wi4GDKO-MUsOrzqlubXaBgagUzo_Iw")' }}
                />
              </div>
              <div className="absolute -bottom-10 -right-10 -z-10 h-64 w-64 rounded-full bg-primary/10 blur-3xl dark:bg-primary/20" />
            </div>
            
            <div className="flex flex-col gap-8 lg:w-1/2">
              <div className="flex flex-col gap-4">
                <span className="text-primary font-bold tracking-wider uppercase text-sm">Nossa Abordagem</span>
                <h2 className="text-text-main text-4xl font-bold leading-tight tracking-[-0.02em] dark:text-white md:text-5xl">
                  Filosofia de Design
                </h2>
                <p className="text-text-muted text-lg leading-relaxed dark:text-gray-400">
                  Acreditamos que a arquitetura deve transcender o visual e tocar o emocional. Combinamos funcionalidade rigorosa com visão artística, criando espaços que respiram e inspiram.
                </p>
                <p className="text-text-muted text-lg leading-relaxed dark:text-gray-400">
                  Nos afastamos do padrão para criar o extraordinário, focando em sustentabilidade, luz natural e a integração perfeita com o ambiente.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-6 pt-4">
                <div className="flex flex-col gap-2">
                  <span className="text-3xl font-bold text-text-main dark:text-white">150+</span>
                  <span className="text-sm text-text-muted dark:text-gray-500">Projetos Entregues</span>
                </div>
                <div className="flex flex-col gap-2">
                  <span className="text-3xl font-bold text-text-main dark:text-white">12</span>
                  <span className="text-sm text-text-muted dark:text-gray-500">Prêmios Internacionais</span>
                </div>
              </div>
              <NavLink to="/about" className="mt-4 flex w-fit items-center gap-2 text-primary font-bold hover:gap-4 transition-all group">
                <span>Ler mais sobre nós</span>
                <span className="material-symbols-outlined text-lg group-hover:translate-x-1 transition-transform">arrow_forward</span>
              </NavLink>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section Snippet */}
      <section className="py-16 bg-background-light dark:bg-[#151b2b]">
        <div className="px-6 lg:px-40 max-w-[1440px] mx-auto">
          <div className="mx-auto max-w-7xl">
            <div className="mb-12 text-center">
              <h2 className="text-3xl font-bold text-text-main dark:text-white md:text-4xl">Especialidades</h2>
              <p className="mt-4 text-text-muted dark:text-gray-400 max-w-2xl mx-auto">Soluções completas desde a concepção até a entrega das chaves.</p>
            </div>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
              {[
                { icon: 'home', title: 'Residencial', desc: 'Casas personalizadas que refletem sua personalidade e estilo de vida único.' },
                { icon: 'apartment', title: 'Comercial', desc: 'Espaços corporativos e comerciais otimizados para produtividade e impacto.' },
                { icon: 'design_services', title: 'Interiores', desc: 'Design de interiores harmônico que une estética e funcionalidade em cada detalhe.' }
              ].map((service, idx) => (
                <div key={idx} className="group flex flex-col gap-4 rounded-xl bg-white p-8 shadow-sm transition-all hover:-translate-y-2 hover:shadow-lg dark:bg-background-dark/50 dark:border dark:border-gray-800">
                  <div className="flex h-14 w-14 items-center justify-center rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                    <span className="material-symbols-outlined text-3xl">{service.icon}</span>
                  </div>
                  <h3 className="text-xl font-bold text-text-main dark:text-white">{service.title}</h3>
                  <p className="text-text-muted dark:text-gray-400">{service.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-20 px-6 lg:px-40 bg-white dark:bg-background-dark">
        <div className="mx-auto max-w-7xl flex flex-col gap-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-2xl">
              <span className="text-primary font-bold tracking-wider uppercase text-sm">Portfolio</span>
              <h2 className="text-text-main text-4xl font-bold leading-tight tracking-[-0.02em] dark:text-white mt-2">
                Projetos em Destaque
              </h2>
            </div>
            <NavLink to="/projects" className="hidden md:flex items-center gap-2 text-text-main font-medium hover:text-primary transition-colors dark:text-white dark:hover:text-primary">
              Ver todos os projetos
              <span className="material-symbols-outlined">arrow_forward</span>
            </NavLink>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-[300px]">
            {featuredProjects.map((project) => (
              <div 
                key={project.id}
                className={`group relative overflow-hidden rounded-xl cursor-pointer ${
                  project.size === 'tall' ? 'md:row-span-2' : 
                  project.size === 'wide' ? 'lg:col-span-2' : ''
                }`}
              >
                <div 
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                  style={{ backgroundImage: `url("${project.imageUrl}")` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
                <div className="absolute bottom-0 left-0 p-6 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  <span className="text-primary text-xs font-bold uppercase tracking-wider mb-2 block">{project.category}</span>
                  <h3 className="text-white text-2xl font-bold">{project.title}</h3>
                  <p className="text-gray-300 text-sm mt-2 opacity-0 group-hover:opacity-100 transition-opacity delay-100">{project.location}</p>
                </div>
              </div>
            ))}
          </div>
          
          <NavLink to="/projects" className="md:hidden flex justify-center items-center gap-2 text-text-main font-bold mt-4 dark:text-white">
            Ver todos os projetos
            <span className="material-symbols-outlined">arrow_forward</span>
          </NavLink>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-background-light dark:bg-[#151b2b]">
        <div className="px-6 lg:px-40 max-w-[1440px] mx-auto">
          <div className="mx-auto max-w-4xl text-center">
            <span className="material-symbols-outlined text-6xl text-primary/30 mb-6">format_quote</span>
            <h3 className="text-2xl md:text-4xl font-medium leading-relaxed text-text-main dark:text-white mb-8">
              "A atenção aos detalhes e a capacidade de traduzir nossos sonhos em estruturas concretas foi algo impressionante. O resultado final superou todas as nossas expectativas."
            </h3>
            <div className="flex flex-col items-center gap-2">
              <div 
                className="h-12 w-12 rounded-full bg-gray-300 bg-cover bg-center"
                style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBG97q0DoQzEgZoV_4V_W1S5qSNiC_PBW_XhAQir1cFUQ7ErbhFNFl90nO01a-350zQ1SZo8f7RXXI5qeHGpncx9lxzrgLKRXpBw9nTG3ktI3yuv_b7kUPlH7UVICqGBR08bPJFvzxKduWly4PbkumDohTF5jC-5G1K2Kebs4-0MHn6mocoU-4EHni7JxjjF0gzWk3ATo2dx-FseLzQm7e8p3iOnb4maKcAvKLHWN6lTZd2Nz1-qwaFTUy6nKIbfBWyilAyTkQ4dlo")' }}
              />
              <div className="text-base font-bold text-text-main dark:text-white">Mariana Souza</div>
              <div className="text-sm text-text-muted dark:text-gray-400">CEO, TechStart</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-24 bg-primary overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "url('https://www.transparenttextures.com/patterns/cubes.png')" }}></div>
        <div className="relative z-10 px-6 lg:px-40 text-center">
          <h2 className="text-3xl font-black text-white md:text-5xl mb-6">Pronto para transformar seu espaço?</h2>
          <p className="text-blue-100 text-lg max-w-2xl mx-auto mb-10">Agende uma consulta inicial para discutirmos suas ideias e como podemos trazê-las à vida.</p>
          <NavLink to="/contact" className="inline-flex h-14 items-center justify-center rounded-full bg-white px-8 text-primary text-lg font-bold shadow-lg hover:bg-gray-100 transition-colors">
            Iniciar Projeto
          </NavLink>
        </div>
      </section>
    </>
  );
};