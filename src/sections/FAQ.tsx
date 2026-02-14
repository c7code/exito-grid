import { useEffect, useRef, useState } from 'react';
import { ChevronDown, HelpCircle, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { faqItems, getCategoriasFAQ } from '@/data/faq';

const FAQ = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [openIndex, setOpenIndex] = useState<number | null>(0);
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

  const categorias = getCategoriasFAQ();

  const filteredFAQ = activeCategory === 'todos'
    ? faqItems
    : faqItems.filter(item => item.categoria === activeCategory);

  return (
    <section id="faq" ref={sectionRef} className="section-padding bg-[#f8fafc]">
      <div className="container-custom">
        {/* Header */}
        <div className="reveal opacity-0 text-center mb-12">
          <span className="text-[#f97316] font-semibold text-sm uppercase tracking-wider">
            Dúvidas Frequentes
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#0f172a] mt-3 mb-6">
            Perguntas <span className="text-[#f97316]">e Respostas</span>
          </h2>
          <p className="text-gray-600 text-lg max-w-3xl mx-auto">
            Encontre respostas para as dúvidas mais comuns sobre nossos serviços,
            normas e processos junto à Neoenergia.
          </p>
        </div>

        {/* Category Filter */}
        <div className="reveal opacity-0 delay-100 mb-10">
          <div className="flex flex-wrap justify-center gap-2">
            <button
              onClick={() => setActiveCategory('todos')}
              className={`px-5 py-2.5 rounded-full font-medium text-sm transition-all duration-300 ${activeCategory === 'todos'
                  ? 'bg-[#0f172a] text-white shadow-lg'
                  : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
                }`}
            >
              Todas
            </button>
            {categorias.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2.5 rounded-full font-medium text-sm transition-all duration-300 ${activeCategory === cat
                    ? 'bg-[#f97316] text-white shadow-lg'
                    : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
                  }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* FAQ Accordion */}
        <div className="reveal opacity-0 delay-200 max-w-4xl mx-auto">
          <div className="space-y-4">
            {filteredFAQ.map((item, index) => (
              <div
                key={index}
                className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100 transition-all duration-300"
              >
                <button
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                  className="w-full flex items-center justify-between p-5 text-left hover:bg-gray-50 transition-colors"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 bg-[#f97316]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <HelpCircle className="w-4 h-4 text-[#f97316]" />
                    </div>
                    <div>
                      <span className="text-xs text-[#f97316] font-medium uppercase tracking-wider">
                        {item.categoria}
                      </span>
                      <h3 className="font-semibold text-[#0f172a] mt-1 pr-4">
                        {item.pergunta}
                      </h3>
                    </div>
                  </div>
                  <ChevronDown
                    className={`w-5 h-5 text-gray-400 flex-shrink-0 transition-transform duration-300 ${openIndex === index ? 'rotate-180' : ''
                      }`}
                  />
                </button>
                <div
                  className={`overflow-hidden transition-all duration-300 ${openIndex === index ? 'max-h-96' : 'max-h-0'
                    }`}
                >
                  <div className="px-5 pb-5 pl-17">
                    <div className="pl-12">
                      <p className="text-gray-600 leading-relaxed">
                        {item.resposta}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Still have questions */}
        <div className="reveal opacity-0 delay-300 mt-16">
          <div className="bg-gradient-to-r from-[#0f172a] to-[#1e3a5f] rounded-2xl p-8 md:p-12 text-center">
            <div className="w-16 h-16 bg-[#f97316] rounded-2xl flex items-center justify-center mx-auto mb-6">
              <MessageCircle className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
              Ainda tem dúvidas?
            </h3>
            <p className="text-white/80 mb-8 max-w-2xl mx-auto">
              Nossa equipe está pronta para esclarecer todas as suas dúvidas.
              Entre em contato e fale diretamente com um especialista.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                onClick={() => document.querySelector('#contato')?.scrollIntoView({ behavior: 'smooth' })}
                className="bg-[#f97316] hover:bg-[#ea580c] text-white font-semibold"
              >
                Falar com Especialista
              </Button>
              <a
                href="https://wa.me/558188906429"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button
                  size="lg"
                  variant="outline"
                  className="border-white/30 text-white hover:bg-white/10 font-semibold"
                >
                  WhatsApp
                </Button>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
