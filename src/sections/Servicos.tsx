import { useEffect, useRef, useState } from 'react';
import { ArrowRight, FileText, Settings, TrendingUp, ClipboardCheck, ChevronRight, Clock, DollarSign, FileCheck, List } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogTitle,
} from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { servicos, categorias, type Servico } from '@/data/servicos';

const Servicos = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [selectedService, setSelectedService] = useState<Servico | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>('todos');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-fade-in-up');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );

    const elements = sectionRef.current?.querySelectorAll('.reveal');
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const filteredServices = activeCategory === 'todos'
    ? servicos
    : servicos.filter(s => s.categoria === activeCategory);

  const getCategoryIcon = (categoriaId: string) => {
    switch (categoriaId) {
      case 'projetos': return FileText;
      case 'instalacoes': return Settings;
      case 'melhorias': return TrendingUp;
      case 'laudos': return ClipboardCheck;
      default: return FileText;
    }
  };

  const getCategoryColor = (categoriaId: string) => {
    switch (categoriaId) {
      case 'projetos': return 'bg-blue-500';
      case 'instalacoes': return 'bg-green-500';
      case 'melhorias': return 'bg-purple-500';
      case 'laudos': return 'bg-orange-500';
      default: return 'bg-gray-500';
    }
  };

  return (
    <section id="servicos" ref={sectionRef} className="section-padding bg-[#f8fafc]">
      <div className="container-custom">
        {/* Header */}
        <div className="reveal opacity-0 text-center mb-12">
          <span className="text-[#f97316] font-semibold text-sm uppercase tracking-wider">
            Nossos Serviços
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#0f172a] mt-3 mb-6">
            Soluções <span className="text-[#f97316]">Completas</span> em Elétrica
          </h2>
          <p className="text-gray-600 text-lg max-w-3xl mx-auto">
            Oferecemos uma gama completa de serviços elétricos, desde projetos até laudos,
            sempre em conformidade com as normas da Neoenergia e ABNT.
          </p>
        </div>

        {/* Category Filter */}
        <div className="reveal opacity-0 delay-100 mb-10">
          <div className="flex flex-wrap justify-center gap-3">
            <button
              onClick={() => setActiveCategory('todos')}
              className={`px-6 py-3 rounded-full font-medium text-sm transition-all duration-300 ${activeCategory === 'todos'
                ? 'bg-[#0f172a] text-white shadow-lg'
                : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
                }`}
            >
              Todos os Serviços
            </button>
            {categorias.map((cat) => {
              const Icon = getCategoryIcon(cat.id);
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`flex items-center gap-2 px-6 py-3 rounded-full font-medium text-sm transition-all duration-300 ${activeCategory === cat.id
                    ? 'bg-[#f97316] text-white shadow-lg'
                    : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
                    }`}
                >
                  <Icon className="w-4 h-4" />
                  {cat.nome}
                </button>
              );
            })}
          </div>
        </div>

        {/* Services Grid */}
        <div className="reveal opacity-0 delay-200">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredServices.map((servico, index) => {
              const Icon = getCategoryIcon(servico.categoria);
              return (
                <div
                  key={servico.id}
                  className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer border border-gray-100"
                  onClick={() => setSelectedService(servico)}
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  {/* Image */}
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={servico.imagem}
                      alt={servico.titulo}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a]/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <div className={`absolute top-4 left-4 p-2 rounded-lg ${getCategoryColor(servico.categoria)}`}>
                      <Icon className="w-4 h-4 text-white" />
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <h3 className="text-lg font-bold text-[#0f172a] mb-2 group-hover:text-[#f97316] transition-colors line-clamp-1">
                      {servico.titulo}
                    </h3>
                    <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                      {servico.resumo}
                    </p>

                    {/* Meta info */}
                    <div className="flex items-center gap-4 text-xs text-gray-500 mb-4">
                      <div className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" />
                        {servico.prazoMedio}
                      </div>
                      <div className="flex items-center gap-1">
                        <DollarSign className="w-3.5 h-3.5" />
                        {servico.valorInvestimento}
                      </div>
                    </div>

                    <button className="flex items-center text-[#f97316] font-semibold text-sm group/btn">
                      Ver detalhes
                      <ArrowRight className="ml-1 w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* CTA */}
        <div className="reveal opacity-0 delay-300 mt-16 text-center">
          <div className="bg-gradient-to-r from-[#0f172a] to-[#1e3a5f] rounded-2xl p-8 md:p-12">
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
              Não encontrou o que procura?
            </h3>
            <p className="text-white/80 mb-6 max-w-2xl mx-auto">
              Entre em contato conosco. Avaliamos sua necessidade e desenvolvemos
              uma solução personalizada para você.
            </p>
            <Button
              size="lg"
              onClick={() => document.querySelector('#contato')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-[#f97316] hover:bg-[#ea580c] text-white font-semibold"
            >
              Falar com Especialista
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>

      {/* Service Detail Dialog */}
      <Dialog open={!!selectedService} onOpenChange={() => setSelectedService(null)}>
        <DialogContent className="max-w-4xl sm:max-w-4xl max-h-[90vh] overflow-y-auto p-0 bg-white">
          {selectedService && (
            <>
              {/* Header Image */}
              <div className="relative h-64">
                <img
                  src={selectedService.imagem}
                  alt={selectedService.titulo}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a] to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-white text-xs font-medium mb-3 ${getCategoryColor(selectedService.categoria)}`}>
                    {(() => {
                      const Icon = getCategoryIcon(selectedService.categoria);
                      return <Icon className="w-3 h-3" />;
                    })()}
                    {categorias.find(c => c.id === selectedService.categoria)?.nome}
                  </div>
                  <DialogTitle className="text-2xl md:text-3xl font-bold text-white">
                    {selectedService.titulo}
                  </DialogTitle>
                </div>
              </div>

              <div className="p-6 md:p-8">
                {/* Description */}
                <p className="text-gray-600 text-lg leading-relaxed mb-8">
                  {selectedService.descricao}
                </p>

                <div className="grid md:grid-cols-2 gap-8">
                  {/* Left Column */}
                  <div className="space-y-6">
                    {/* Benefícios */}
                    <div>
                      <h4 className="flex items-center gap-2 font-bold text-[#0f172a] mb-4">
                        <div className="w-8 h-8 bg-[#f97316]/10 rounded-lg flex items-center justify-center">
                          <TrendingUp className="w-4 h-4 text-[#f97316]" />
                        </div>
                        Benefícios
                      </h4>
                      <ul className="space-y-2">
                        {selectedService.beneficios.map((beneficio, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-gray-600 text-sm">
                            <ChevronRight className="w-4 h-4 text-[#f97316] flex-shrink-0 mt-0.5" />
                            {beneficio}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Etapas */}
                    <div>
                      <h4 className="flex items-center gap-2 font-bold text-[#0f172a] mb-4">
                        <div className="w-8 h-8 bg-[#f97316]/10 rounded-lg flex items-center justify-center">
                          <List className="w-4 h-4 text-[#f97316]" />
                        </div>
                        Etapas do Serviço
                      </h4>
                      <ol className="space-y-2">
                        {selectedService.etapas.map((etapa, idx) => (
                          <li key={idx} className="flex items-start gap-3 text-gray-600 text-sm">
                            <span className="w-5 h-5 bg-[#0f172a] text-white rounded-full flex items-center justify-center text-xs flex-shrink-0">
                              {idx + 1}
                            </span>
                            {etapa}
                          </li>
                        ))}
                      </ol>
                    </div>
                  </div>

                  {/* Right Column */}
                  <div className="space-y-6">
                    {/* Normas */}
                    <div>
                      <h4 className="flex items-center gap-2 font-bold text-[#0f172a] mb-4">
                        <div className="w-8 h-8 bg-[#f97316]/10 rounded-lg flex items-center justify-center">
                          <FileCheck className="w-4 h-4 text-[#f97316]" />
                        </div>
                        Normas Aplicáveis
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {selectedService.normas.map((norma, idx) => (
                          <Badge key={idx} variant="secondary" className="bg-[#f8fafc] text-[#0f172a]">
                            {norma}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    {/* Documentos */}
                    <div>
                      <h4 className="flex items-center gap-2 font-bold text-[#0f172a] mb-4">
                        <div className="w-8 h-8 bg-[#f97316]/10 rounded-lg flex items-center justify-center">
                          <FileText className="w-4 h-4 text-[#f97316]" />
                        </div>
                        Documentos Necessários
                      </h4>
                      <ul className="space-y-2">
                        {selectedService.documentosNecessarios.map((doc, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-gray-600 text-sm">
                            <ChevronRight className="w-4 h-4 text-[#f97316] flex-shrink-0 mt-0.5" />
                            {doc}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Info Cards */}
                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-[#f8fafc] rounded-xl p-4">
                        <div className="flex items-center gap-2 text-gray-500 text-xs mb-1">
                          <Clock className="w-4 h-4" />
                          Prazo Médio
                        </div>
                        <div className="font-semibold text-[#0f172a]">{selectedService.prazoMedio}</div>
                      </div>
                      <div className="bg-[#f8fafc] rounded-xl p-4">
                        <div className="flex items-center gap-2 text-gray-500 text-xs mb-1">
                          <DollarSign className="w-4 h-4" />
                          Investimento
                        </div>
                        <div className="font-semibold text-[#0f172a]">{selectedService.valorInvestimento}</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* CTA */}
                <div className="mt-8 pt-6 border-t border-gray-100 space-y-3">
                  <Button
                    className="w-full bg-[#f97316] hover:bg-[#ea580c] text-white font-semibold py-6"
                    onClick={() => {
                      setSelectedService(null);
                      document.querySelector('#contato')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                  >
                    Solicitar Orçamento para este Serviço
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                  <Button
                    asChild
                    className="w-full bg-[#25D366] hover:bg-[#1ebe57] text-white font-semibold py-6"
                  >
                    <a
                      href={`https://wa.me/558188906429?text=${encodeURIComponent(`Olá! Gostaria de saber mais sobre o serviço: ${selectedService.titulo}`)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" /></svg>
                      Falar pelo WhatsApp
                    </a>
                  </Button>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default Servicos;
