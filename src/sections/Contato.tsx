import { useEffect, useRef, useState } from 'react';
import { Phone, Mail, MapPin, Clock, Send, CheckCircle2, MessageSquare } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { servicos, categorias } from '@/data/servicos';

const Contato = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    nome: '',
    email: '',
    telefone: '',
    empresa: '',
    tipoServico: '',
    servicoEspecifico: '',
    mensagem: '',
  });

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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({
        nome: '',
        email: '',
        telefone: '',
        empresa: '',
        tipoServico: '',
        servicoEspecifico: '',
        mensagem: '',
      });
    }, 5000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const filteredServicos = formData.tipoServico
    ? servicos.filter(s => s.categoria === formData.tipoServico)
    : [];

  const contactInfo = [
    {
      icon: Phone,
      title: 'Telefone',
      content: '+55 81 8890-6429',
      href: 'tel:+558188906429',
    },
    {
      icon: MessageSquare,
      title: 'WhatsApp',
      content: '+55 81 8890-6429',
      href: 'https://wa.me/558188906429',
    },
    {
      icon: Mail,
      title: 'E-mail',
      content: 'contato@exitogrid.com.br',
      href: 'mailto:contato@exitogrid.com.br',
    },
    {
      icon: MapPin,
      title: 'Endereço',
      content: 'Galeria Santo Antônio - Av. Fernando Simões Barbosa - Boa Viagem, Recife - PE, 51020-000',
      href: '#',
    },
    {
      icon: Clock,
      title: 'Horário de Atendimento',
      content: 'Seg - Sex: 8h às 18h | Plantão 24h',
      href: '#',
    },
  ];

  return (
    <section id="contato" ref={sectionRef} className="section-padding bg-white">
      <div className="container-custom">
        {/* Header */}
        <div className="reveal opacity-0 text-center mb-16">
          <span className="text-[#f97316] font-semibold text-sm uppercase tracking-wider">
            Entre em Contato
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#0f172a] mt-3 mb-6">
            Vamos <span className="text-[#f97316]">Conversar</span>
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Preencha o formulário abaixo ou entre em contato diretamente.
            Nossa equipe retornará em até 24 horas úteis.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-12">
          {/* Contact Info */}
          <div className="reveal opacity-0 delay-100 lg:col-span-2">
            <div className="bg-gradient-to-br from-[#0f172a] to-[#1e3a5f] rounded-2xl p-8 text-white h-full">
              <h3 className="text-2xl font-bold mb-8">Informações de Contato</h3>

              <div className="space-y-6">
                {contactInfo.map((item) => (
                  <a
                    key={item.title}
                    href={item.href}
                    className="flex items-start gap-4 group hover:opacity-80 transition-opacity"
                  >
                    <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-[#f97316] transition-colors">
                      <item.icon className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-white/60 text-sm">{item.title}</div>
                      <div className="font-medium">{item.content}</div>
                    </div>
                  </a>
                ))}
              </div>

              {/* WhatsApp CTA */}
              <div className="mt-8 p-6 bg-white/10 rounded-xl border border-white/20">
                <div className="flex items-center gap-3 mb-4">
                  <MessageSquare className="w-6 h-6 text-[#f97316]" />
                  <span className="font-semibold">Atendimento via WhatsApp</span>
                </div>
                <p className="text-white/70 text-sm mb-4">
                  Resposta mais rápida? Envie uma mensagem diretamente pelo WhatsApp.
                </p>
                <a
                  href="https://wa.me/558188906429"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white font-semibold px-6 py-3 rounded-xl transition-colors"
                >
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" /></svg>
                  Iniciar Conversa
                </a>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="reveal opacity-0 delay-200 lg:col-span-3">
            <div className="bg-[#f8fafc] rounded-2xl p-8">
              {isSubmitted ? (
                <div className="flex flex-col items-center justify-center py-16 text-center">
                  <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mb-6 animate-scale-in">
                    <CheckCircle2 className="w-12 h-12 text-green-600" />
                  </div>
                  <h3 className="text-2xl font-bold text-[#0f172a] mb-3">
                    Mensagem Enviada!
                  </h3>
                  <p className="text-gray-600 max-w-md">
                    Agradecemos seu contato. Nossa equipe analisará sua solicitação
                    e retornará em até 24 horas úteis.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="nome" className="text-[#0f172a] font-medium">
                        Nome completo *
                      </Label>
                      <Input
                        id="nome"
                        name="nome"
                        value={formData.nome}
                        onChange={handleChange}
                        placeholder="Seu nome"
                        required
                        className="bg-white border-gray-200 focus:border-[#f97316] focus:ring-[#f97316]/20 h-12"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-[#0f172a] font-medium">
                        E-mail *
                      </Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="seu@email.com"
                        required
                        className="bg-white border-gray-200 focus:border-[#f97316] focus:ring-[#f97316]/20 h-12"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="telefone" className="text-[#0f172a] font-medium">
                        Telefone / WhatsApp *
                      </Label>
                      <Input
                        id="telefone"
                        name="telefone"
                        value={formData.telefone}
                        onChange={handleChange}
                        placeholder="+55 81 8890-6429"
                        required
                        className="bg-white border-gray-200 focus:border-[#f97316] focus:ring-[#f97316]/20 h-12"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="empresa" className="text-[#0f172a] font-medium">
                        Empresa / Imóvel
                      </Label>
                      <Input
                        id="empresa"
                        name="empresa"
                        value={formData.empresa}
                        onChange={handleChange}
                        placeholder="Nome da empresa ou imóvel"
                        className="bg-white border-gray-200 focus:border-[#f97316] focus:ring-[#f97316]/20 h-12"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="tipoServico" className="text-[#0f172a] font-medium">
                        Categoria de Serviço
                      </Label>
                      <Select
                        value={formData.tipoServico}
                        onValueChange={(value) => {
                          setFormData({ ...formData, tipoServico: value, servicoEspecifico: '' });
                        }}
                      >
                        <SelectTrigger className="bg-white border-gray-200 focus:border-[#f97316] focus:ring-[#f97316]/20 h-12">
                          <SelectValue placeholder="Selecione a categoria" />
                        </SelectTrigger>
                        <SelectContent>
                          {categorias.map((cat) => (
                            <SelectItem key={cat.id} value={cat.id}>
                              {cat.nome}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="servicoEspecifico" className="text-[#0f172a] font-medium">
                        Serviço Específico
                      </Label>
                      <Select
                        value={formData.servicoEspecifico}
                        onValueChange={(value) => setFormData({ ...formData, servicoEspecifico: value })}
                        disabled={!formData.tipoServico}
                      >
                        <SelectTrigger className="bg-white border-gray-200 focus:border-[#f97316] focus:ring-[#f97316]/20 h-12">
                          <SelectValue placeholder={formData.tipoServico ? "Selecione o serviço" : "Selecione a categoria primeiro"} />
                        </SelectTrigger>
                        <SelectContent>
                          {filteredServicos.map((servico) => (
                            <SelectItem key={servico.id} value={servico.id}>
                              {servico.titulo}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="mensagem" className="text-[#0f172a] font-medium">
                      Descreva sua necessidade *
                    </Label>
                    <Textarea
                      id="mensagem"
                      name="mensagem"
                      value={formData.mensagem}
                      onChange={handleChange}
                      placeholder="Conte-nos sobre seu projeto: tipo de imóvel, demanda estimada, localização, prazo desejado..."
                      required
                      rows={5}
                      className="bg-white border-gray-200 focus:border-[#f97316] focus:ring-[#f97316]/20 resize-none"
                    />
                  </div>

                  <Button
                    type="submit"
                    className="w-full bg-[#f97316] hover:bg-[#ea580c] text-white font-semibold py-6 text-lg btn-shine"
                  >
                    <Send className="mr-2 w-5 h-5" />
                    Enviar Solicitação
                  </Button>

                  <p className="text-center text-sm text-gray-500">
                    Ao enviar, você concorda com nossa{' '}
                    <a href="#" className="text-[#f97316] hover:underline">
                      Política de Privacidade
                    </a>
                    . Seus dados estão seguros.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contato;
