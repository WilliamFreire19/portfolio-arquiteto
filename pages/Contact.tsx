import React, { useState } from 'react';

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'Projeto Residencial',
    message: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Formatting the message for WhatsApp
    const message = `*Novo Contato via Site*\n\n*Nome:* ${formData.name}\n*Email:* ${formData.email}\n*Telefone:* ${formData.phone}\n*Assunto:* ${formData.subject}\n\n*Mensagem:* ${formData.message}`;
    
    // Target number: 91991883384. Assuming Brazil country code 55.
    const phoneNumber = "5591991883384";
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    
    window.open(whatsappUrl, '_blank');
  };

  return (
    <div className="bg-background-light dark:bg-background-dark min-h-screen flex flex-col">
      <div className="w-full px-4 sm:px-10 py-10 sm:py-16 max-w-[1280px] mx-auto flex flex-col gap-12">
        {/* Page Heading */}
        <div className="flex flex-col gap-4 max-w-3xl">
          <span className="text-primary font-bold tracking-wider uppercase text-sm">Fale Conosco</span>
          <h1 className="text-4xl sm:text-5xl font-black leading-tight tracking-[-0.033em] text-text-main dark:text-white">
            Vamos projetar algo único?
          </h1>
          <p className="text-text-muted dark:text-gray-400 text-lg font-normal leading-relaxed max-w-2xl">
            Estamos prontos para transformar suas ideias em realidade. Preencha o formulário abaixo para iniciar uma conversa sobre seu próximo projeto, ou visite nosso escritório.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16">
          {/* Contact Form Section */}
          <div className="lg:col-span-7 flex flex-col">
            <div className="bg-white dark:bg-surface-dark border border-border-light dark:border-border-dark rounded-xl p-6 sm:p-10 shadow-sm">
              <h3 className="text-xl font-bold mb-8 text-text-main dark:text-white">Envie uma mensagem</h3>
              <form className="flex flex-col gap-6" onSubmit={handleSubmit}>
                {/* Name & Email Row */}
                <div className="flex flex-col sm:flex-row gap-6">
                  <label className="flex flex-col flex-1 gap-2">
                    <span className="text-sm font-semibold text-text-main dark:text-white">Nome Completo</span>
                    <input 
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full h-12 px-4 rounded-lg bg-background-light dark:bg-background-dark border border-border-light dark:border-border-dark text-text-main dark:text-white placeholder:text-text-muted focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none transition-all" 
                      placeholder="Seu nome" 
                      type="text"
                    />
                  </label>
                  <label className="flex flex-col flex-1 gap-2">
                    <span className="text-sm font-semibold text-text-main dark:text-white">E-mail</span>
                    <input 
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full h-12 px-4 rounded-lg bg-background-light dark:bg-background-dark border border-border-light dark:border-border-dark text-text-main dark:text-white placeholder:text-text-muted focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none transition-all" 
                      placeholder="seu@email.com" 
                      type="email"
                    />
                  </label>
                </div>
                {/* Phone & Subject Row */}
                <div className="flex flex-col sm:flex-row gap-6">
                  <label className="flex flex-col flex-1 gap-2">
                    <span className="text-sm font-semibold text-text-main dark:text-white">Telefone</span>
                    <input 
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full h-12 px-4 rounded-lg bg-background-light dark:bg-background-dark border border-border-light dark:border-border-dark text-text-main dark:text-white placeholder:text-text-muted focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none transition-all" 
                      placeholder="(91) 99999-9999" 
                      type="tel"
                    />
                  </label>
                  <label className="flex flex-col flex-1 gap-2">
                    <span className="text-sm font-semibold text-text-main dark:text-white">Assunto</span>
                    <div className="relative">
                      <select 
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        className="w-full h-12 px-4 rounded-lg bg-background-light dark:bg-background-dark border border-border-light dark:border-border-dark text-text-main dark:text-white focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none appearance-none cursor-pointer transition-all"
                      >
                        <option>Projeto Residencial</option>
                        <option>Projeto Comercial</option>
                        <option>Consultoria de Interiores</option>
                        <option>Outro</option>
                      </select>
                      <span className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-text-muted">
                        <span className="material-symbols-outlined">expand_more</span>
                      </span>
                    </div>
                  </label>
                </div>
                {/* Message Textarea */}
                <label className="flex flex-col gap-2">
                  <span className="text-sm font-semibold text-text-main dark:text-white">Mensagem</span>
                  <textarea 
                    name="message"
                    required
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full min-h-[160px] p-4 rounded-lg bg-background-light dark:bg-background-dark border border-border-light dark:border-border-dark text-text-main dark:text-white placeholder:text-text-muted focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none resize-y transition-all" 
                    placeholder="Conte-nos um pouco sobre seu projeto, metragem aproximada e ideias..."
                  ></textarea>
                </label>
                {/* Submit Button */}
                <div className="pt-2">
                  <button className="group w-full sm:w-auto h-12 px-8 bg-primary hover:bg-blue-700 text-white font-bold rounded-lg transition-all shadow-lg shadow-primary/25 flex items-center justify-center gap-2" type="submit">
                    <span>Enviar para WhatsApp</span>
                    <span className="material-symbols-outlined text-lg group-hover:translate-x-1 transition-transform">send</span>
                  </button>
                </div>
              </form>
            </div>
          </div>

          {/* Info & Map Sidebar */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="flex flex-col gap-4">
              {[
                { icon: 'mail', label: 'E-mail', val: 'contato@elainearq.com', sub: 'Responderemos em até 24h' },
                { icon: 'call', label: 'Telefone', val: '(91) 99188-3384', sub: 'Seg-Sex, 9h às 18h' },
                { icon: 'location_on', label: 'Escritório', val: 'Av. Paulista, 1000 - Bela Vista', sub: 'São Paulo, SP' }
              ].map((item, idx) => (
                <div key={idx} className="flex items-start gap-4 p-5 rounded-xl bg-white dark:bg-surface-dark border border-border-light dark:border-border-dark shadow-sm hover:border-primary/30 transition-colors group">
                  <div className="flex items-center justify-center size-12 rounded-full bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white transition-colors shrink-0">
                    <span className="material-symbols-outlined">{item.icon}</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-sm font-bold text-text-main dark:text-white">{item.label}</span>
                    <p className="text-text-muted dark:text-gray-400">{item.val}</p>
                    <p className="text-xs text-text-muted/60 mt-1">{item.sub}</p>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="relative w-full h-[300px] lg:h-full min-h-[300px] rounded-xl overflow-hidden border border-border-light dark:border-border-dark shadow-sm group">
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCUeK85WLUDpyjhGSEf4ah9ZVhpywW-9QPon2c0pZSajQB3aHloQ4tQpXpH32QSDUmaPR2SMqjFcS6FDz1FApY_02f8dlKS1DsE41O3mfCUtuAFKvKW8TZPiql7371uHTZ2JhVYSsj0GTEutALA-WMDRhZW5MCkRqn5SFhLXYZhFay3jiOxnyhsnzxnCy7BI2w0ZFW2wSDP4pMEtcYahck02ytNixoJ2Fbk8kDblRKqn5f9j7y8DqOTrEBfQyhAtY2-9cv0vo2HOiw" 
                alt="Map showing location" 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-80"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background-dark/80 to-transparent pointer-events-none"></div>
              <div className="absolute bottom-4 left-4 right-4 p-4 bg-white/95 dark:bg-surface-dark/95 backdrop-blur rounded-lg shadow-lg border border-border-light dark:border-border-dark flex items-center justify-between">
                <div className="flex flex-col">
                  <span className="text-xs font-bold text-primary uppercase tracking-wide">Nossa Localização</span>
                  <span className="text-sm font-bold text-text-main dark:text-white">Av. Paulista, 1000</span>
                </div>
                <button className="flex items-center justify-center size-10 bg-primary text-white rounded-lg hover:bg-blue-700 transition-colors">
                  <span className="material-symbols-outlined text-xl">near_me</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};