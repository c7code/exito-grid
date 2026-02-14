import { useEffect, useRef } from 'react';
import { Target, Lightbulb, Users, Award, Shield, TrendingUp, Clock } from 'lucide-react';

const Sobre = () => {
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

  const diferenciais = [
    { icon: Award, title: 'Experiência Comprovada', desc: '15 anos no mercado elétrico' },
    { icon: Shield, title: 'Segurança Garantida', desc: 'Conformidade com todas as normas' },
    { icon: TrendingUp, title: 'Alta Aprovação', desc: '98% dos projetos aprovados' },
    { icon: Clock, title: 'Agilidade', desc: 'Cumprimento de prazos' },
  ];

  const valores = [
    {
      icon: Target,
      title: 'Missão',
      desc: 'Fornecer soluções elétricas seguras e eficientes, garantindo a satisfação total dos nossos clientes através de excelência técnica e comprometimento.',
    },
    {
      icon: Lightbulb,
      title: 'Visão',
      desc: 'Ser referência nacional em projetos e instalações elétricas de média e baixa tensão, reconhecida pela qualidade e conformidade com normas.',
    },
    {
      icon: Users,
      title: 'Valores',
      desc: 'Segurança, qualidade, ética, inovação e compromisso com o cliente. Cada projeto é tratado com dedicação e responsabilidade.',
    },
  ];

  return (
    <section id="sobre" ref={sectionRef} className="section-padding bg-white">
      <div className="container-custom">
        {/* Main About Section */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center mb-24">
          {/* Image */}
          <div className="reveal opacity-0 relative order-2 lg:order-1">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="/sobre-consultoria.jpg"
                alt="Equipe Exitogrid em reunião"
                className="w-full h-auto object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a]/30 to-transparent" />
            </div>
            {/* Experience Badge */}
            <div className="absolute -bottom-6 -right-6 bg-[#f97316] text-white rounded-2xl p-6 shadow-xl">
              <div className="text-5xl font-bold">15+</div>
              <div className="text-sm mt-1">Anos de<br />Experiência</div>
            </div>
            {/* Secondary Badge */}
            <div className="absolute -top-4 -left-4 bg-[#0f172a] text-white rounded-xl p-4 shadow-xl">
              <div className="text-3xl font-bold">500+</div>
              <div className="text-xs text-white/70">Projetos</div>
            </div>
          </div>

          {/* Content */}
          <div className="order-1 lg:order-2">
            <div className="reveal opacity-0">
              <span className="text-[#f97316] font-semibold text-sm uppercase tracking-wider">
                Quem Somos
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#0f172a] mt-3 mb-6 leading-tight">
                Excelência em <span className="text-[#f97316]">Engenharia Elétrica</span>
              </h2>
            </div>

            <div className="reveal opacity-0 delay-100">
              <p className="text-gray-600 text-lg leading-relaxed mb-6">
                A <strong className="text-[#0f172a]">Exitogrid</strong> é uma empresa especializada 
                em projetos e instalações elétricas de média e baixa tensão. Nossa equipe de 
                engenheiros eletricistas e técnicos credenciados possui vasta experiência em 
                atender às exigências da Neoenergia e outras concessionárias.
              </p>
              <p className="text-gray-600 text-lg leading-relaxed mb-8">
                Desde projetos de entrada de energia até subestações completas, oferecemos 
                soluções personalizadas que garantem segurança, eficiência e conformidade 
                com todas as normas técnicas vigentes.
              </p>
            </div>

            {/* Diferenciais Grid */}
            <div className="reveal opacity-0 delay-200 grid grid-cols-2 gap-4">
              {diferenciais.map((item, index) => (
                <div key={index} className="flex items-start gap-3 p-4 bg-[#f8fafc] rounded-xl">
                  <div className="p-2 bg-[#f97316]/10 rounded-lg">
                    <item.icon className="w-5 h-5 text-[#f97316]" />
                  </div>
                  <div>
                    <div className="font-semibold text-[#0f172a] text-sm">{item.title}</div>
                    <div className="text-gray-500 text-xs">{item.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Valores Section */}
        <div className="reveal opacity-0 delay-300">
          <div className="text-center mb-12">
            <span className="text-[#f97316] font-semibold text-sm uppercase tracking-wider">
              Nossa Essência
            </span>
            <h3 className="text-2xl md:text-3xl lg:text-4xl font-bold text-[#0f172a] mt-3">
              Nossos <span className="text-[#f97316]">Pilares</span>
            </h3>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {valores.map((valor) => (
              <div
                key={valor.title}
                className="bg-gradient-to-br from-[#f8fafc] to-white rounded-2xl p-8 border border-gray-100 hover-lift text-center group"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-[#0f172a]/5 rounded-2xl mb-6 group-hover:bg-[#f97316] transition-colors duration-300">
                  <valor.icon className="w-8 h-8 text-[#0f172a] group-hover:text-white transition-colors duration-300" />
                </div>
                <h4 className="text-xl font-bold text-[#0f172a] mb-4">{valor.title}</h4>
                <p className="text-gray-600 leading-relaxed">{valor.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Sobre;
