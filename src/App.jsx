import React, { useState } from 'react'
import { 
  Home, 
  Building2, 
  Key, 
  TrendingUp, 
  Award, 
  Phone, 
  Mail, 
  MapPin, 
  CheckCircle2,
  Menu,
  X,
  MessageCircle
} from 'lucide-react'

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const scrollToSection = (id) => {
    const element = document.getElementById(id)
    element?.scrollIntoView({ behavior: 'smooth' })
    setMobileMenuOpen(false)
  }

  return (
    <div className="min-h-screen bg-primary-50">
      {/* Header/Navbar */}
      <header className="fixed w-full bg-white/95 backdrop-blur-sm shadow-md z-50">
        <nav className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-2">
              <Building2 className="w-8 h-8 text-primary-600" />
              <div>
                <h1 className="text-xl md:text-2xl font-bold text-primary-800">Anderson Ricardo</h1>
                <p className="text-xs text-primary-600">Corretor de Imóveis</p>
              </div>
            </div>
            
            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-8">
              <button onClick={() => scrollToSection('inicio')} className="text-primary-700 hover:text-primary-900 transition">Início</button>
              <button onClick={() => scrollToSection('servicos')} className="text-primary-700 hover:text-primary-900 transition">Serviços</button>
              <button onClick={() => scrollToSection('sobre')} className="text-primary-700 hover:text-primary-900 transition">Sobre</button>
              <button onClick={() => scrollToSection('contato')} className="text-primary-700 hover:text-primary-900 transition">Contato</button>
            </div>

            {/* Mobile Menu Button */}
            <button 
              className="md:hidden text-primary-700"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden mt-4 pb-4 space-y-3">
              <button onClick={() => scrollToSection('inicio')} className="block w-full text-left text-primary-700 hover:text-primary-900 transition py-2">Início</button>
              <button onClick={() => scrollToSection('servicos')} className="block w-full text-left text-primary-700 hover:text-primary-900 transition py-2">Serviços</button>
              <button onClick={() => scrollToSection('sobre')} className="block w-full text-left text-primary-700 hover:text-primary-900 transition py-2">Sobre</button>
              <button onClick={() => scrollToSection('contato')} className="block w-full text-left text-primary-700 hover:text-primary-900 transition py-2">Contato</button>
            </div>
          )}
        </nav>
      </header>

      {/* Hero Section */}
      <section id="inicio" className="pt-24 md:pt-32 pb-16 md:pb-24 bg-gradient-to-br from-primary-100 via-accent-100 to-primary-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-block mb-6 px-4 py-2 bg-primary-600 text-white rounded-full text-sm font-medium">
              Seu parceiro imobiliário de confiança
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-primary-900 mb-6">
              Encontre o Imóvel dos Seus Sonhos
            </h1>
            <p className="text-lg md:text-xl text-primary-700 mb-8 max-w-2xl mx-auto">
              Com anos de experiência no mercado imobiliário, ajudo você a realizar o sonho da casa própria ou fazer o melhor investimento.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="https://wa.me/5582993496392" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-8 py-4 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition shadow-lg hover:shadow-xl transform hover:-translate-y-1 duration-200"
              >
                <MessageCircle className="w-5 h-5 mr-2" />
                Fale no WhatsApp
              </a>
              <button 
                onClick={() => scrollToSection('servicos')}
                className="inline-flex items-center justify-center px-8 py-4 bg-white text-primary-700 rounded-lg hover:bg-primary-50 transition border-2 border-primary-300"
              >
                Conheça os Serviços
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="servicos" className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-primary-900 mb-4">Serviços Especializados</h2>
            <p className="text-lg text-primary-600 max-w-2xl mx-auto">
              Soluções completas para todas as suas necessidades imobiliárias
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Service Card 1 */}
            <div className="bg-primary-50 rounded-xl p-8 hover:shadow-xl transition transform hover:-translate-y-2 duration-300">
              <div className="w-14 h-14 bg-primary-600 rounded-lg flex items-center justify-center mb-6">
                <Home className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-primary-900 mb-3">Compra de Imóveis</h3>
              <p className="text-primary-700">
                Encontre a casa perfeita para você e sua família. Assessoria completa desde a busca até a assinatura do contrato.
              </p>
            </div>

            {/* Service Card 2 */}
            <div className="bg-primary-50 rounded-xl p-8 hover:shadow-xl transition transform hover:-translate-y-2 duration-300">
              <div className="w-14 h-14 bg-primary-600 rounded-lg flex items-center justify-center mb-6">
                <Key className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-primary-900 mb-3">Venda de Imóveis</h3>
              <p className="text-primary-700">
                Venda seu imóvel com segurança e pelo melhor preço. Marketing profissional e negociação especializada.
              </p>
            </div>

            {/* Service Card 3 */}
            <div className="bg-primary-50 rounded-xl p-8 hover:shadow-xl transition transform hover:-translate-y-2 duration-300">
              <div className="w-14 h-14 bg-primary-600 rounded-lg flex items-center justify-center mb-6">
                <Building2 className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-primary-900 mb-3">Locação</h3>
              <p className="text-primary-700">
                Alugue ou anuncie seu imóvel com toda a segurança. Contratos bem elaborados e suporte completo.
              </p>
            </div>

            {/* Service Card 4 */}
            <div className="bg-primary-50 rounded-xl p-8 hover:shadow-xl transition transform hover:-translate-y-2 duration-300">
              <div className="w-14 h-14 bg-primary-600 rounded-lg flex items-center justify-center mb-6">
                <TrendingUp className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-primary-900 mb-3">Investimentos</h3>
              <p className="text-primary-700">
                Consultoria para investimentos imobiliários. Análise de mercado e oportunidades de valorização.
              </p>
            </div>

            {/* Service Card 5 */}
            <div className="bg-primary-50 rounded-xl p-8 hover:shadow-xl transition transform hover:-translate-y-2 duration-300">
              <div className="w-14 h-14 bg-primary-600 rounded-lg flex items-center justify-center mb-6">
                <Award className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-primary-900 mb-3">Avaliação</h3>
              <p className="text-primary-700">
                Avaliação profissional do seu imóvel. Laudo técnico baseado em análise de mercado atualizada.
              </p>
            </div>

            {/* Service Card 6 */}
            <div className="bg-primary-50 rounded-xl p-8 hover:shadow-xl transition transform hover:-translate-y-2 duration-300">
              <div className="w-14 h-14 bg-primary-600 rounded-lg flex items-center justify-center mb-6">
                <CheckCircle2 className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-primary-900 mb-3">Assessoria Completa</h3>
              <p className="text-primary-700">
                Acompanhamento em todas as etapas do processo. Documentação, financiamento e regularização.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="sobre" className="py-16 md:py-24 bg-gradient-to-br from-primary-100 to-accent-100">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-12">
              <div className="text-center mb-8">
                <h2 className="text-3xl md:text-5xl font-bold text-primary-900 mb-4">Sobre Anderson Ricardo</h2>
                <div className="w-20 h-1 bg-primary-600 mx-auto mb-6"></div>
              </div>
              
              <div className="space-y-6 text-primary-700 text-lg">
                <p>
                  Com uma trajetória sólida no mercado imobiliário, dedico-me a transformar sonhos em realidade, conectando pessoas aos imóveis ideais.
                </p>
                <p>
                  Minha missão é oferecer um atendimento personalizado, transparente e profissional, garantindo que cada cliente tenha a melhor experiência possível em suas transações imobiliárias.
                </p>
                <p>
                  Seja para comprar, vender ou investir, conto com conhecimento profundo do mercado local e um compromisso inabalável com a satisfação dos meus clientes.
                </p>
              </div>

              <div className="mt-10 grid md:grid-cols-3 gap-6">
                <div className="text-center p-6 bg-primary-50 rounded-lg">
                  <div className="text-3xl font-bold text-primary-600 mb-2">100+</div>
                  <div className="text-primary-700">Imóveis Vendidos</div>
                </div>
                <div className="text-center p-6 bg-primary-50 rounded-lg">
                  <div className="text-3xl font-bold text-primary-600 mb-2">98%</div>
                  <div className="text-primary-700">Clientes Satisfeitos</div>
                </div>
                <div className="text-center p-6 bg-primary-50 rounded-lg">
                  <div className="text-3xl font-bold text-primary-600 mb-2">5+</div>
                  <div className="text-primary-700">Anos de Experiência</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contato" className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-5xl font-bold text-primary-900 mb-4">Entre em Contato</h2>
              <p className="text-lg text-primary-600">
                Estou pronto para ajudar você a encontrar o imóvel perfeito
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {/* Contact Info */}
              <div className="space-y-6">
                <div className="flex items-start space-x-4 p-6 bg-primary-50 rounded-lg hover:shadow-lg transition">
                  <div className="w-12 h-12 bg-primary-600 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-bold text-primary-900 mb-1">Telefone / WhatsApp</h3>
                    <a href="tel:+5582993496392" className="text-primary-700 hover:text-primary-900 transition">
                      (82) 99349-6392
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-4 p-6 bg-primary-50 rounded-lg hover:shadow-lg transition">
                  <div className="w-12 h-12 bg-primary-600 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-bold text-primary-900 mb-1">E-mail</h3>
                    <a href="mailto:contato@andersonricardo.com" className="text-primary-700 hover:text-primary-900 transition">
                      contato@andersonricardo.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-4 p-6 bg-primary-50 rounded-lg hover:shadow-lg transition">
                  <div className="w-12 h-12 bg-primary-600 rounded-lg flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-bold text-primary-900 mb-1">Localização</h3>
                    <p className="text-primary-700">
                      Alagoas, Brasil
                    </p>
                  </div>
                </div>
              </div>

              {/* CTA Card */}
              <div className="bg-gradient-to-br from-primary-600 to-primary-800 rounded-2xl p-8 text-white flex flex-col justify-center">
                <h3 className="text-2xl md:text-3xl font-bold mb-4">Pronto para começar?</h3>
                <p className="mb-6 text-primary-100">
                  Entre em contato agora e descubra como posso ajudar você a realizar seus objetivos imobiliários.
                </p>
                <a 
                  href="https://wa.me/5582993496392" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-8 py-4 bg-white text-primary-700 rounded-lg hover:bg-primary-50 transition font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-1 duration-200"
                >
                  <MessageCircle className="w-5 h-5 mr-2" />
                  Chamar no WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-primary-900 text-white py-8">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-2 mb-4 md:mb-0">
              <Building2 className="w-6 h-6" />
              <span className="font-bold">Anderson Ricardo - Corretor de Imóveis</span>
            </div>
            <div className="text-primary-300 text-sm text-center md:text-right">
              <p>&copy; {new Date().getFullYear()} Todos os direitos reservados.</p>
              <p className="mt-1">CRECI: [Número do CRECI]</p>
            </div>
          </div>
        </div>
      </footer>

      {/* WhatsApp Floating Button */}
      <a 
        href="https://wa.me/5582993496392" 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 w-14 h-14 bg-green-500 rounded-full flex items-center justify-center shadow-lg hover:shadow-xl hover:bg-green-600 transition transform hover:scale-110 z-50"
        aria-label="WhatsApp"
      >
        <MessageCircle className="w-7 h-7 text-white" />
      </a>
    </div>
  )
}

export default App
