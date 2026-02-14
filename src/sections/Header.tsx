import { useState, useEffect } from 'react';
import { Menu, X, ChevronDown, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import logoImg from '@/assets/LOGO SITE EXITO GRID.png';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  const servicosDropdown = [
    { name: 'Projetos Elétricos', href: '#servicos', filter: 'projetos' },
    { name: 'Instalações', href: '#servicos', filter: 'instalacoes' },
    { name: 'Melhorias', href: '#servicos', filter: 'melhorias' },
    { name: 'Laudos', href: '#servicos', filter: 'laudos' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled
        ? 'bg-white/95 backdrop-blur-xl shadow-lg py-3'
        : 'bg-transparent py-5'
        }`}
    >
      <div className="container-custom">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('#home');
            }}
            className="flex items-center gap-3 group"
          >
            <img
              src={logoImg}
              alt="ExitoGrid Logo"
              className={`h-12 w-auto object-contain transition-all duration-300 ${isScrolled ? '' : 'brightness-0 invert'
                }`}
            />
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('#home');
              }}
              className={`px-4 py-2 text-sm font-medium transition-all duration-300 rounded-lg hover:bg-[#f97316]/10 ${isScrolled ? 'text-[#0f172a]' : 'text-white'
                }`}
            >
              Home
            </a>
            <a
              href="#sobre"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('#sobre');
              }}
              className={`px-4 py-2 text-sm font-medium transition-all duration-300 rounded-lg hover:bg-[#f97316]/10 ${isScrolled ? 'text-[#0f172a]' : 'text-white'
                }`}
            >
              Quem Somos
            </a>

            {/* Serviços Dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button
                  className={`flex items-center gap-1 px-4 py-2 text-sm font-medium transition-all duration-300 rounded-lg hover:bg-[#f97316]/10 ${isScrolled ? 'text-[#0f172a]' : 'text-white'
                    }`}
                >
                  Serviços
                  <ChevronDown className="w-4 h-4" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="center" className="w-56">
                {servicosDropdown.map((item) => (
                  <DropdownMenuItem
                    key={item.name}
                    onClick={() => scrollToSection(item.href)}
                    className="cursor-pointer"
                  >
                    {item.name}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            <a
              href="#normas"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('#normas');
              }}
              className={`px-4 py-2 text-sm font-medium transition-all duration-300 rounded-lg hover:bg-[#f97316]/10 ${isScrolled ? 'text-[#0f172a]' : 'text-white'
                }`}
            >
              Normas
            </a>
            <a
              href="#faq"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('#faq');
              }}
              className={`px-4 py-2 text-sm font-medium transition-all duration-300 rounded-lg hover:bg-[#f97316]/10 ${isScrolled ? 'text-[#0f172a]' : 'text-white'
                }`}
            >
              FAQ
            </a>
            <a
              href="#clientes"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('#clientes');
              }}
              className={`px-4 py-2 text-sm font-medium transition-all duration-300 rounded-lg hover:bg-[#f97316]/10 ${isScrolled ? 'text-[#0f172a]' : 'text-white'
                }`}
            >
              Clientes
            </a>
            <a
              href="#contato"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('#contato');
              }}
              className={`px-4 py-2 text-sm font-medium transition-all duration-300 rounded-lg hover:bg-[#f97316]/10 ${isScrolled ? 'text-[#0f172a]' : 'text-white'
                }`}
            >
              Contato
            </a>
          </nav>

          {/* CTA Buttons */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href="tel:+558188906429"
              className={`flex items-center gap-2 text-sm font-medium transition-colors ${isScrolled ? 'text-[#0f172a]' : 'text-white'
                }`}
            >
              <Phone className="w-4 h-4" />
              +55 81 8890-6429
            </a>
            <Button
              onClick={() => scrollToSection('#contato')}
              className={`font-semibold transition-all duration-300 btn-shine ${isScrolled
                ? 'bg-[#f97316] hover:bg-[#ea580c] text-white'
                : 'bg-white text-[#0f172a] hover:bg-white/90'
                }`}
            >
              Solicitar Orçamento
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? (
              <X className={`w-6 h-6 ${isScrolled ? 'text-[#0f172a]' : 'text-white'}`} />
            ) : (
              <Menu className={`w-6 h-6 ${isScrolled ? 'text-[#0f172a]' : 'text-white'}`} />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        <div
          className={`lg:hidden overflow-hidden transition-all duration-500 ${isMobileMenuOpen ? 'max-h-[500px] opacity-100 mt-4' : 'max-h-0 opacity-0'
            }`}
        >
          <nav className="flex flex-col gap-2 bg-white rounded-2xl p-6 shadow-2xl">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('#home');
              }}
              className="text-[#0f172a] font-medium py-3 px-4 hover:bg-[#f97316]/10 rounded-lg transition-colors"
            >
              Home
            </a>
            <a
              href="#sobre"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('#sobre');
              }}
              className="text-[#0f172a] font-medium py-3 px-4 hover:bg-[#f97316]/10 rounded-lg transition-colors"
            >
              Quem Somos
            </a>
            <a
              href="#servicos"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('#servicos');
              }}
              className="text-[#0f172a] font-medium py-3 px-4 hover:bg-[#f97316]/10 rounded-lg transition-colors"
            >
              Serviços
            </a>
            <a
              href="#normas"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('#normas');
              }}
              className="text-[#0f172a] font-medium py-3 px-4 hover:bg-[#f97316]/10 rounded-lg transition-colors"
            >
              Normas
            </a>
            <a
              href="#faq"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('#faq');
              }}
              className="text-[#0f172a] font-medium py-3 px-4 hover:bg-[#f97316]/10 rounded-lg transition-colors"
            >
              FAQ
            </a>
            <a
              href="#clientes"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('#clientes');
              }}
              className="text-[#0f172a] font-medium py-3 px-4 hover:bg-[#f97316]/10 rounded-lg transition-colors"
            >
              Clientes
            </a>
            <a
              href="#contato"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('#contato');
              }}
              className="text-[#0f172a] font-medium py-3 px-4 hover:bg-[#f97316]/10 rounded-lg transition-colors"
            >
              Contato
            </a>
            <Button
              onClick={() => scrollToSection('#contato')}
              className="bg-[#f97316] hover:bg-[#ea580c] text-white font-semibold mt-2"
            >
              Solicitar Orçamento
            </Button>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
