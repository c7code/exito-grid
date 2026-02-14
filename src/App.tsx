import Header from './sections/Header';
import Hero from './sections/Hero';
import Sobre from './sections/Sobre';
import Servicos from './sections/Servicos';
import Normas from './sections/Normas';
import FAQ from './sections/FAQ';
import Clientes from './sections/Clientes';
import Contato from './sections/Contato';
import Footer from './sections/Footer';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <Hero />
        <Sobre />
        <Servicos />
        <Normas />
        <Clientes />
        <FAQ />
        <Contato />
      </main>
      <Footer />
    </div>
  );
}

export default App;
