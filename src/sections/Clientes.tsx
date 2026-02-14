import { useEffect, useRef } from 'react';
import { Building2, Star, TrendingUp, Award } from 'lucide-react';

const Clientes = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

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

  const clientes = [
    {
      nome: 'MRV Engenharia',
      imagem: '/cliente-mrv.jpg',
      segmento: 'Construtora',
      projetos: 'Projetos de entrada de energia para empreendimentos residenciais',
    },
    {
      nome: 'Direcional Engenharia',
      imagem: '/cliente-direcional.jpg',
      segmento: 'Construtora',
      projetos: 'Instalações elétricas em condomínios e edifícios',
    },
    {
      nome: 'Rio Ave Construtora',
      imagem: '/cliente-rioave.jpg',
      segmento: 'Construtora',
      projetos: 'Subestações e infraestrutura elétrica',
    },
    {
      nome: 'Moura Dubeux',
      imagem: '/cliente-mouradubeux.jpg',
      segmento: 'Construtora',
      projetos: 'Projetos elétricos completos para loteamentos',
    },
    {
      nome: 'VL Construtora',
      imagem: '/cliente-vl.jpg',
      segmento: 'Construtora',
      projetos: 'Adequações e aumento de carga',
    },
    {
      nome: 'Viana e Moura',
      imagem: '/cliente-vianaemoura.jpg',
      segmento: 'Construtora',
      projetos: 'Laudos técnicos e vistorias',
    },
    {
      nome: 'Selfit Academia',
      imagem: '/cliente-selfit.jpg',
      segmento: 'Academia',
      projetos: 'Instalações elétricas para rede de academias',
    },
  ];

  const stats = [
    { icon: Building2, value: '50+', label: 'Clientes Atendidos' },
    { icon: Star, value: '98%', label: 'Satisfação' },
    { icon: TrendingUp, value: '500+', label: 'Projetos Entregues' },
    { icon: Award, value: '15', label: 'Anos no Mercado' },
  ];

  return (
    <section id="clientes" ref={sectionRef} className="section-padding bg-white overflow-hidden">
      <div className="container-custom">
        {/* Header */}
        <div className="reveal opacity-0 text-center mb-16">
          <span className="text-[#f97316] font-semibold text-sm uppercase tracking-wider">
            Nossos Clientes
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#0f172a] mt-3 mb-6">
            Quem <span className="text-[#f97316]">Confia</span> em Nós
          </h2>
          <p className="text-gray-600 text-lg max-w-3xl mx-auto">
            Grandes empresas e construtoras escolhem a Exitogrid para seus projetos elétricos.
            A confiança dessas marcas é o resultado da nossa excelência e comprometimento.
          </p>
        </div>

        {/* Stats Bar */}
        <div className="reveal opacity-0 delay-100 mb-16">
          <div className="bg-gradient-to-r from-[#0f172a] to-[#1e3a5f] rounded-2xl p-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-[#f97316]/20 rounded-xl mb-3">
                    <stat.icon className="w-6 h-6 text-[#f97316]" />
                  </div>
                  <div className="text-3xl md:text-4xl font-bold text-white">{stat.value}</div>
                  <div className="text-white/70 text-sm">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Clientes Grid */}
        <div className="reveal opacity-0 delay-200">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {clientes.map((cliente, index) => (
              <div
                key={cliente.nome}
                className="group bg-[#f8fafc] rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300 border border-gray-100"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {/* Logo Container */}
                <div className="relative h-40 bg-white p-6 flex items-center justify-center border-b border-gray-100">
                  <img
                    src={cliente.imagem}
                    alt={cliente.nome}
                    className="max-w-full max-h-full object-contain transition-transform duration-300 group-hover:scale-105"
                  />
                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-[#0f172a]/90 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <span className="text-white font-semibold text-sm px-4 text-center">
                      {cliente.projetos}
                    </span>
                  </div>
                </div>

                {/* Info */}
                <div className="p-5">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-semibold text-[#0f172a] text-sm line-clamp-1">
                        {cliente.nome}
                      </h3>
                      <span className="text-xs text-gray-500">{cliente.segmento}</span>
                    </div>
                    <div className="w-8 h-8 bg-[#f97316]/10 rounded-lg flex items-center justify-center">
                      <Star className="w-4 h-4 text-[#f97316]" />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA - Seja nosso cliente */}
        <div className="reveal opacity-0 delay-300 mt-16">
          <div className="bg-gradient-to-br from-[#f8fafc] to-white rounded-2xl p-8 md:p-12 border border-gray-100 text-center">
            <div className="max-w-2xl mx-auto">
              <h3 className="text-2xl md:text-3xl font-bold text-[#0f172a] mb-4">
                Faça parte do nosso time de clientes
              </h3>
              <p className="text-gray-600 mb-8">
                Junte-se a empresas de sucesso que confiam na Exitogrid para seus projetos elétricos.
                Solicite um orçamento e descubra como podemos ajudar seu negócio.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button
                  onClick={() => document.querySelector('#contato')?.scrollIntoView({ behavior: 'smooth' })}
                  className="inline-flex items-center justify-center gap-2 bg-[#f97316] hover:bg-[#ea580c] text-white font-semibold px-8 py-4 rounded-xl transition-colors"
                >
                  Solicitar Orçamento
                </button>
                <a
                  href="https://wa.me/558188906429"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-green-500 hover:bg-green-600 text-white font-semibold px-8 py-4 rounded-xl transition-colors"
                >
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                  Falar no WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Clientes;
