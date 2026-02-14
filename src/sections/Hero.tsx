import { useEffect, useRef } from 'react';
import { ArrowRight, Phone, Zap, Shield, Award, TrendingUp, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Hero = () => {
  const heroRef = useRef<HTMLDivElement>(null);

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

    const elements = heroRef.current?.querySelectorAll('.reveal');
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const stats = [
    { icon: Award, value: '15+', label: 'Anos de Experiência', suffix: '' },
    { icon: Shield, value: '500', label: 'Projetos Aprovados', suffix: '+' },
    { icon: TrendingUp, value: '98', label: 'Taxa de Aprovação', suffix: '%' },
    { icon: Zap, value: '24h', label: 'Atendimento', suffix: '' },
  ];

  const diferenciais = [
    'Projetos aprovados na primeira vistoria',
    'Conformidade total com normas da Neoenergia',
    'Equipe especializada em média e baixa tensão',
    'Acompanhamento completo até a energização',
  ];

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="/hero-transmissao.jpg"
          alt="Linhas de transmissão de energia"
          className="w-full h-full object-cover"
        />
        <div className="hero-overlay absolute inset-0" />
      </div>

      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-96 h-96 bg-[#f97316]/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-[500px] h-[500px] bg-[#3b82f6]/10 rounded-full blur-3xl animate-pulse delay-500" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-radial from-[#f97316]/5 to-transparent rounded-full" />
      </div>

      {/* Content */}
      <div className="relative z-10 container-custom pt-28 pb-16">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <div className="text-center lg:text-left">
            <div className="reveal opacity-0 inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-5 py-2.5 mb-6 border border-white/20">
              <Zap className="w-4 h-4 text-[#f97316]" />
              <span className="text-white/90 text-sm font-semibold tracking-wide">
                ESPECIALISTAS EM MÉDIA E BAIXA TENSÃO
              </span>
            </div>

            <h1 className="reveal opacity-0 text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-white leading-[1.1] mb-6 delay-100">
              Soluções Elétricas{' '}
              <span className="gradient-text">Aprovadas</span>{' '}
              na Neoenergia
            </h1>

            <p className="reveal opacity-0 text-lg md:text-xl text-white/80 mb-8 max-w-xl mx-auto lg:mx-0 delay-200 leading-relaxed">
              Projetos, instalações e laudos técnicos em conformidade com todas as normas.
              Deixe sua infraestrutura elétrica em mãos de quem entende do assunto.
            </p>

            {/* Diferenciais */}
            <div className="reveal opacity-0 delay-300 mb-8">
              <div className="grid sm:grid-cols-2 gap-3">
                {diferenciais.map((item, index) => (
                  <div key={index} className="flex items-center gap-2 text-white/90">
                    <CheckCircle2 className="w-5 h-5 text-[#f97316] flex-shrink-0" />
                    <span className="text-sm">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="reveal opacity-0 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start delay-400">
              <Button
                size="lg"
                onClick={() => scrollToSection('#contato')}
                className="bg-[#f97316] hover:bg-[#ea580c] text-white font-semibold px-8 py-6 text-lg group animate-pulse-glow btn-shine"
              >
                Solicitar Orçamento Grátis
                <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() => scrollToSection('#servicos')}
                className="border-white/30 text-white hover:bg-white/10 font-semibold px-8 py-6 text-lg"
              >
                Ver Nossos Serviços
              </Button>
            </div>

            {/* Contact Quick */}
            <div className="reveal opacity-0 mt-8 flex items-center gap-6 justify-center lg:justify-start delay-500">
              <a
                href="tel:+558188906429"
                className="flex items-center gap-2 text-white/80 hover:text-[#f97316] transition-colors"
              >
                <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center">
                  <Phone className="w-4 h-4" />
                </div>
                <div className="text-left">
                  <div className="text-xs text-white/60">Ligue agora</div>
                  <div className="font-semibold">+55 81 8890-6429</div>
                </div>
              </a>
            </div>
          </div>

          {/* Right Content - Stats Cards */}
          <div className="hidden lg:grid grid-cols-2 gap-4">
            {stats.map((stat, index) => (
              <div
                key={stat.label}
                className={`reveal opacity-0 bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 hover-lift delay-${(index + 3) * 100}`}
              >
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-[#f97316]/20 rounded-xl">
                    <stat.icon className="w-6 h-6 text-[#f97316]" />
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-white">{stat.value}{stat.suffix}</div>
                    <div className="text-white/70 text-sm">{stat.label}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Mobile Stats */}
        <div className="lg:hidden mt-12 grid grid-cols-2 gap-4">
          {stats.map((stat) => (
            <div key={stat.label} className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20 text-center">
              <div className="text-2xl font-bold text-white">{stat.value}{stat.suffix}</div>
              <div className="text-xs text-white/70">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center pt-2">
          <div className="w-1.5 h-3 bg-white/50 rounded-full animate-pulse" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
