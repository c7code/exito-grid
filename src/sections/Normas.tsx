import { useEffect, useRef } from 'react';
import { FileCheck, BookOpen, Shield, AlertTriangle, CheckCircle2, ExternalLink } from 'lucide-react';

const Normas = () => {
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

  const normasABNT = [
    {
      codigo: 'NBR 5410',
      nome: 'Instalações Elétricas de Baixa Tensão',
      descricao: 'Estabelece as condições que as instalações elétricas de baixa tensão devem satisfazer para garantir a segurança de pessoas e animais, o funcionamento adequado e a conservação do patrimônio.',
    },
    {
      codigo: 'NBR 14039',
      nome: 'Instalações Elétricas de Média Tensão',
      descricao: 'Aplica-se a instalações elétricas de média tensão, estabelecendo requisitos para projeto, construção, operação e manutenção.',
    },
    {
      codigo: 'NBR 5419',
      nome: 'SPDA - Sistema de Proteção contra Descargas',
      descricao: 'Define os requisitos para proteção de estruturas contra danos físicos e lesões a pessoas por descargas atmosféricas.',
    },
    {
      codigo: 'NBR 7117',
      nome: 'Aterramento de Sistemas Elétricos',
      descricao: 'Estabelece critérios para projeto, instalação e manutenção de sistemas de aterramento em instalações elétricas.',
    },
    {
      codigo: 'NBR 5422',
      nome: 'Redes Aéreas de Distribuição',
      descricao: 'Aplica-se ao projeto, construção e operação de redes aéreas de distribuição de energia elétrica.',
    },
    {
      codigo: 'NBR 61439',
      nome: 'Conjuntos de Distribuição de Baixa Tensão',
      descricao: 'Define requisitos para conjuntos de distribuição de baixa tensão, incluindo quadros e painéis.',
    },
  ];

  const modulosNeoenergia = [
    {
      codigo: 'Módulo 3',
      nome: 'Acesso de Terceiros',
      descricao: 'Estabelece os procedimentos para acesso de instalações de consumidores ao Sistema de Distribuição da Neoenergia.',
    },
    {
      codigo: 'Módulo 4',
      nome: 'Expansão do Sistema',
      descricao: 'Define as regras para expansão da rede elétrica, incluindo extensão de redes e novas ligações.',
    },
    {
      codigo: 'Módulo 8',
      nome: 'Relação com Clientes',
      descricao: 'Estabelece os procedimentos para atendimento ao cliente, incluindo ligações novas, aumento de carga e deslocamentos.',
    },
  ];

  const normasRegulamentadoras = [
    {
      codigo: 'NR-10',
      nome: 'Segurança em Instalações Elétricas',
      descricao: 'Estabelece requisitos e condições mínimas para segurança no trabalho com instalações elétricas.',
    },
    {
      codigo: 'NR-35',
      nome: 'Trabalho em Altura',
      descricao: 'Aplica-se aos trabalhos realizados em altura, incluindo instalações em postes e estruturas elevadas.',
    },
  ];

  return (
    <section id="normas" ref={sectionRef} className="section-padding bg-white">
      <div className="container-custom">
        {/* Header */}
        <div className="reveal opacity-0 text-center mb-16">
          <span className="text-[#f97316] font-semibold text-sm uppercase tracking-wider">
            Conformidade e Segurança
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#0f172a] mt-3 mb-6">
            Normas Técnicas <span className="text-[#f97316]">Aplicáveis</span>
          </h2>
          <p className="text-gray-600 text-lg max-w-3xl mx-auto">
            Todos os nossos projetos e instalações seguem rigorosamente as normas técnicas 
            da ABNT, requisitos da Neoenergia e Normas Regulamentadoras do MTE.
          </p>
        </div>

        {/* Importance Banner */}
        <div className="reveal opacity-0 delay-100 mb-16">
          <div className="bg-gradient-to-r from-[#0f172a] to-[#1e3a5f] rounded-2xl p-8 md:p-10">
            <div className="flex flex-col md:flex-row items-center gap-6">
              <div className="w-16 h-16 bg-[#f97316] rounded-2xl flex items-center justify-center flex-shrink-0">
                <Shield className="w-8 h-8 text-white" />
              </div>
              <div className="text-center md:text-left">
                <h3 className="text-xl md:text-2xl font-bold text-white mb-2">
                  Por que a conformidade com as normas é importante?
                </h3>
                <p className="text-white/80">
                  A observância das normas técnicas garante a segurança de pessoas e equipamentos, 
                  evita acidentes, reduz riscos de incêndio, assegura a aprovação na concessionária 
                  e mantém a validade dos seguros. Além disso, é exigência legal e pode evitar 
                  multas e responsabilizações.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Normas Grid */}
        <div className="grid lg:grid-cols-3 gap-8">
          {/* ABNT */}
          <div className="reveal opacity-0 delay-200">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-blue-500 rounded-xl flex items-center justify-center">
                <BookOpen className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-[#0f172a]">Normas ABNT</h3>
                <p className="text-gray-500 text-sm">Associação Brasileira de Normas Técnicas</p>
              </div>
            </div>
            <div className="space-y-4">
              {normasABNT.map((norma) => (
                <div key={norma.codigo} className="bg-[#f8fafc] rounded-xl p-4 hover:shadow-md transition-shadow">
                  <div className="flex items-start gap-3">
                    <FileCheck className="w-5 h-5 text-blue-500 flex-shrink-0 mt-0.5" />
                    <div>
                      <div className="font-semibold text-[#0f172a] text-sm">{norma.codigo}</div>
                      <div className="text-gray-700 text-sm">{norma.nome}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Neoenergia */}
          <div className="reveal opacity-0 delay-300">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-[#f97316] rounded-xl flex items-center justify-center">
                <CheckCircle2 className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-[#0f172a]">Neoenergia</h3>
                <p className="text-gray-500 text-sm">Módulos do PRODIST</p>
              </div>
            </div>
            <div className="space-y-4">
              {modulosNeoenergia.map((modulo) => (
                <div key={modulo.codigo} className="bg-[#f8fafc] rounded-xl p-4 hover:shadow-md transition-shadow">
                  <div className="flex items-start gap-3">
                    <FileCheck className="w-5 h-5 text-[#f97316] flex-shrink-0 mt-0.5" />
                    <div>
                      <div className="font-semibold text-[#0f172a] text-sm">{modulo.codigo}</div>
                      <div className="text-gray-700 text-sm">{modulo.nome}</div>
                      <div className="text-gray-500 text-xs mt-1">{modulo.descricao}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-6 p-4 bg-orange-50 rounded-xl border border-orange-100">
              <div className="flex items-start gap-3">
                <AlertTriangle className="w-5 h-5 text-[#f97316] flex-shrink-0 mt-0.5" />
                <div className="text-sm text-gray-700">
                  <strong>Importante:</strong> Todos os projetos devem estar em conformidade com o 
                  Módulo 8 da Neoenergia para obter aprovação e energização.
                </div>
              </div>
            </div>
          </div>

          {/* NRs */}
          <div className="reveal opacity-0 delay-400">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-green-500 rounded-xl flex items-center justify-center">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-[#0f172a]">Normas Regulamentadoras</h3>
                <p className="text-gray-500 text-sm">Ministério do Trabalho e Emprego</p>
              </div>
            </div>
            <div className="space-y-4">
              {normasRegulamentadoras.map((nr) => (
                <div key={nr.codigo} className="bg-[#f8fafc] rounded-xl p-4 hover:shadow-md transition-shadow">
                  <div className="flex items-start gap-3">
                    <FileCheck className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                    <div>
                      <div className="font-semibold text-[#0f172a] text-sm">{nr.codigo}</div>
                      <div className="text-gray-700 text-sm">{nr.nome}</div>
                      <div className="text-gray-500 text-xs mt-1">{nr.descricao}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-6 p-4 bg-green-50 rounded-xl border border-green-100">
              <div className="flex items-start gap-3">
                <Shield className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                <div className="text-sm text-gray-700">
                  <strong>Segurança:</strong> Nossa equipe é treinada e certificada para 
                  trabalhar em conformidade com todas as Normas Regulamentadoras.
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="reveal opacity-0 delay-500 mt-16 text-center">
          <p className="text-gray-600 mb-4">
            Tem dúvidas sobre a aplicabilidade de alguma norma ao seu projeto?
          </p>
          <a
            href="#contato"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector('#contato')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-2 text-[#f97316] font-semibold hover:underline"
          >
            Fale com nossos especialistas
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Normas;
