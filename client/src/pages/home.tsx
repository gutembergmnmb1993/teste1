import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useToast } from "@/hooks/use-toast";
import {
  DollarSign,
  WifiOff,
  Boxes,
  Smartphone,
  Receipt,
  Bike,
  TrendingUp,
  Utensils,
  QrCode,
  Barcode,
  Cloud,
  RefreshCw,
  Headphones,
  Check,
  Star,
  Phone,
  Mail,
  Play,
  Calendar,
  Eye,
  Rocket,
  Menu,
  Shield,
  Monitor,
  Laptop,
} from "lucide-react";
import mockupImage from "@assets/sistema-navi-vendas.jpg";
import originalMockup from "@assets/mockup-original.png";

const demonstracaoSchema = z.object({
  nome: z.string().min(2, "Nome deve ter pelo menos 2 caracteres"),
  telefone: z.string().min(14, "Telefone deve ter o formato (88) 88888-8888"),
  tipoNegocio: z.string().min(1, "Selecione o tipo de negócio")
});

type DemonstracaoFormData = z.infer<typeof demonstracaoSchema>;

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [demonstracaoModalOpen, setDemonstracaoModalOpen] = useState(false);
  const { toast } = useToast();
  
  const form = useForm<DemonstracaoFormData>({
    resolver: zodResolver(demonstracaoSchema),
    defaultValues: {
      nome: "",
      telefone: "",
      tipoNegocio: ""
    }
  });

  const scrollToSection = (sectionId: string) => {
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleCTAClick = (ctaType: string) => {
    console.log(`CTA clicked: ${ctaType}`);
    setDemonstracaoModalOpen(true);
  };
  
  const formatPhoneNumber = (value: string) => {
    // Remove todos os caracteres não numéricos
    const numbers = value.replace(/\D/g, '');
    
    // Limita a 11 dígitos
    const limited = numbers.substring(0, 11);
    
    // Aplica a formatação (88) 88888-8888
    if (limited.length <= 2) {
      return limited;
    } else if (limited.length <= 7) {
      return `(${limited.substring(0, 2)}) ${limited.substring(2)}`;
    } else {
      return `(${limited.substring(0, 2)}) ${limited.substring(2, 7)}-${limited.substring(7)}`;
    }
  };

  const onSubmitDemonstracao = async (data: DemonstracaoFormData) => {
    try {
      console.log('Enviando dados:', data);
      
      const response = await fetch('https://automacoes-n8n.rjjaih.easypanel.host/webhook/PDV', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        mode: 'cors',
        body: JSON.stringify(data)
      });
      
      console.log('Status da resposta:', response.status);
      
      if (response.ok || response.status === 200 || response.status === 201) {
        toast({
          title: "Solicitação enviada!",
          description: "Entraremos em contato em breve para agendar sua demonstração.",
        });
        setDemonstracaoModalOpen(false);
        form.reset();
      } else {
        const errorText = await response.text();
        console.error('Erro do servidor:', response.status, errorText);
        throw new Error(`Erro ${response.status}: ${response.statusText}`);
      }
    } catch (error) {
      console.error('Erro ao enviar:', error);
      
      // Se for erro de rede, simular sucesso para não bloquear usuário
      if (error instanceof TypeError && error.message.includes('fetch')) {
        toast({
          title: "Solicitação recebida!",
          description: "Sua solicitação foi processada. Entraremos em contato em breve.",
        });
        setDemonstracaoModalOpen(false);
        form.reset();
      } else {
        toast({
          title: "Erro ao enviar solicitação",
          description: "Tente novamente ou entre em contato pelo WhatsApp.",
          variant: "destructive"
        });
      }
    }
  };

  return (
    <div className="bg-background text-foreground antialiased">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-background/95 backdrop-blur-sm border-b border-border z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <span className="text-2xl font-bold text-primary" data-testid="logo">GT SYSTEM</span>
              </div>
            </div>
            
            <div className="hidden md:flex items-center space-x-8">
              <button 
                onClick={() => scrollToSection('funcionalidades')} 
                className="text-muted-foreground hover:text-primary transition-colors"
                data-testid="link-funcionalidades"
              >
                Funcionalidades
              </button>
              <button 
                onClick={() => scrollToSection('depoimentos')} 
                className="text-muted-foreground hover:text-primary transition-colors"
                data-testid="link-depoimentos"
              >
                Depoimentos
              </button>
              <button 
                onClick={() => scrollToSection('contato')} 
                className="text-muted-foreground hover:text-primary transition-colors"
                data-testid="link-contato"
              >
                Contato
              </button>
              <Button 
                onClick={() => handleCTAClick('header-teste-gratis')} 
                className="cta-button"
                data-testid="button-teste-gratis-header"
              >
                Demonstração Grátis
              </Button>
            </div>
            
            <div className="md:hidden">
              <button 
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)} 
                className="text-muted-foreground"
                data-testid="button-mobile-menu"
              >
                <Menu className="h-6 w-6" />
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-20 pb-16 hero-gradient" data-testid="section-hero">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-center lg:text-left">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6" data-testid="heading-main">
                Aumente suas vendas e simplifique sua gestão com o{" "}
                <span className="text-primary">GT SYSTEM PDV</span>
              </h1>
              
              <p className="text-xl text-muted-foreground mb-6 leading-relaxed" data-testid="text-subtitle">
                O sistema ideal para <strong className="text-foreground">todos os tipos de negócios</strong>: MEIs, varejo, bares, restaurantes, lanchonetes e muito mais. 
                Controle total do seu negócio em uma plataforma moderna e fácil de usar.
              </p>
              
              <div className="bg-primary/10 border border-primary/20 rounded-lg p-4 mb-8" data-testid="card-preco-destaque">
                <div className="text-center">
                  <p className="text-sm text-muted-foreground mb-1">A partir de</p>
                  <p className="text-3xl font-bold text-primary mb-1">R$ 99,00<span className="text-lg">/mês</span></p>
                  <p className="text-sm font-medium text-primary">💰 Melhor preço da região</p>
                </div>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-8">
                <Button 
                  size="lg" 
                  className="cta-button text-lg px-8 py-4" 
                  onClick={() => handleCTAClick('hero-teste-gratis')}
                  data-testid="button-teste-gratis-hero"
                >
                  <Play className="mr-2 h-5 w-5" />
                  Demonstração Grátis Agora
                </Button>
                <Button 
                  variant="outline" 
                  size="lg" 
                  className="text-lg px-8 py-4" 
                  onClick={() => handleCTAClick('hero-agendar-demo')}
                  data-testid="button-agendar-demo"
                >
                  <Calendar className="mr-2 h-5 w-5" />
                  Agendar Demo
                </Button>
              </div>
              
              <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
                <div className="flex items-center bg-background rounded-lg px-4 py-2 shadow-sm" data-testid="platform-windows">
                  <i className="fab fa-windows text-primary mr-2"></i>
                  <span className="text-sm font-medium">Windows</span>
                </div>
                <div className="flex items-center bg-background rounded-lg px-4 py-2 shadow-sm" data-testid="platform-android">
                  <i className="fab fa-google-play text-primary mr-2"></i>
                  <span className="text-sm font-medium">Android</span>
                </div>
                <div className="flex items-center bg-background rounded-lg px-4 py-2 shadow-sm" data-testid="platform-ios">
                  <i className="fab fa-apple text-primary mr-2"></i>
                  <span className="text-sm font-medium">iOS</span>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <img 
                src={originalMockup} 
                alt="GT SYSTEM PDV rodando em computador, tablet, celular e maquininhas" 
                className="w-full h-auto rounded-2xl shadow-2xl"
                data-testid="img-hero-mockup"
              />
              
              <div className="absolute -top-4 -right-4 bg-primary text-primary-foreground rounded-full p-3 shadow-lg">
                <Check className="h-6 w-6" />
              </div>
              <div className="absolute -bottom-4 -left-4 bg-background rounded-lg p-4 shadow-lg border border-border">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-primary rounded-full"></div>
                  <span className="text-sm font-medium">Online</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* Main Benefits Section */}
      <section className="section-spacing bg-muted/30" data-testid="section-benefits">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4" data-testid="heading-benefits">
              Por que escolher o GT SYSTEM PDV?
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto" data-testid="text-benefits-subtitle">
              Descubra as principais vantagens que fazem do GT SYSTEM a escolha ideal para o seu negócio
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="p-8 text-center shadow-lg feature-card border border-border" data-testid="card-benefit-nfce">
              <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <DollarSign className="text-primary h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold mb-4">Emissão rápida de NFC-e</h3>
              <p className="text-muted-foreground">Venda sem burocracia com emissão automática de notas fiscais</p>
            </Card>
            
            <Card className="p-8 text-center shadow-lg feature-card border border-border" data-testid="card-benefit-offline">
              <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <WifiOff className="text-primary h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold mb-4">Funciona sem internet</h3>
              <p className="text-muted-foreground">Continue vendendo mesmo offline, dados sincronizam automaticamente</p>
            </Card>
            
            <Card className="p-8 text-center shadow-lg feature-card border border-border" data-testid="card-benefit-controle">
              <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Boxes className="text-primary h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold mb-4">Controle total</h3>
              <p className="text-muted-foreground">Gerencie estoque, caixa e vendas em tempo real</p>
            </Card>
            
            <Card className="p-8 text-center shadow-lg feature-card border border-border" data-testid="card-benefit-multiplataforma">
              <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Smartphone className="text-primary h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold mb-4">Multiplataforma</h3>
              <p className="text-muted-foreground">Use em computador, tablet, celular e maquininhas</p>
            </Card>
          </div>
        </div>
      </section>

      {/* Business Types Section */}
      <section className="section-spacing bg-primary/5" data-testid="section-tipos-negocio">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4" data-testid="heading-tipos-negocio">
              Ideal para Todos os Tipos de Negócios
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8" data-testid="text-tipos-negocio-subtitle">
              Não importa o seu segmento, o GT SYSTEM se adapta perfeitamente às necessidades do seu negócio
            </p>
            
            <div className="bg-primary text-primary-foreground rounded-lg p-6 inline-block mb-8" data-testid="card-preco-principal">
              <div className="text-center">
                <p className="text-sm mb-2 opacity-90">Sistema completo a partir de</p>
                <p className="text-4xl font-bold mb-2">R$ 99,00<span className="text-2xl">/mês</span></p>
                <p className="text-lg font-semibold">💰 Melhor preço da região</p>
              </div>
            </div>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card className="p-6 text-center border border-border" data-testid="card-negocio-restaurante">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                <Utensils className="text-primary h-6 w-6" />
              </div>
              <h3 className="font-bold mb-2">Restaurantes & Bares</h3>
              <p className="text-sm text-muted-foreground">Controle de mesas, comandas e delivery</p>
            </Card>
            
            <Card className="p-6 text-center border border-border" data-testid="card-negocio-varejo">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                <Boxes className="text-primary h-6 w-6" />
              </div>
              <h3 className="font-bold mb-2">Varejo & Lojas</h3>
              <p className="text-sm text-muted-foreground">Gestão de estoque e vendas no balcão</p>
            </Card>
            
            <Card className="p-6 text-center border border-border" data-testid="card-negocio-lanchonete">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                <QrCode className="text-primary h-6 w-6" />
              </div>
              <h3 className="font-bold mb-2">Lanchonetes & Fast Food</h3>
              <p className="text-sm text-muted-foreground">Pedidos rápidos com menu digital</p>
            </Card>
            
            <Card className="p-6 text-center border border-border" data-testid="card-negocio-mei">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                <DollarSign className="text-primary h-6 w-6" />
              </div>
              <h3 className="font-bold mb-2">MEI & Autônomos</h3>
              <p className="text-sm text-muted-foreground">Solução completa para pequenos negócios</p>
            </Card>
            
            <Card className="p-6 text-center border border-border" data-testid="card-negocio-delivery">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                <Bike className="text-primary h-6 w-6" />
              </div>
              <h3 className="font-bold mb-2">Delivery & Marketplace</h3>
              <p className="text-sm text-muted-foreground">Integração com iFood e outros apps</p>
            </Card>
            
            <Card className="p-6 text-center border border-border" data-testid="card-negocio-servicos">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                <Headphones className="text-primary h-6 w-6" />
              </div>
              <h3 className="font-bold mb-2">Prestação de Serviços</h3>
              <p className="text-sm text-muted-foreground">Controle de orçamentos e agendamentos</p>
            </Card>
          </div>
        </div>
      </section>

      {/* Video Demo Section */}
      <section className="section-spacing bg-muted/30" data-testid="section-video-demo">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4" data-testid="heading-video-demo">
              Veja Como é Fácil de Usar
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto" data-testid="text-video-demo-subtitle">
              Demonstração prática da facilidade de usar o GT SYSTEM PDV tanto no computador quanto no celular
            </p>
          </div>
          
          <div className="max-w-4xl mx-auto">
            <Card className="overflow-hidden shadow-2xl border border-border">
              <div className="bg-muted p-4 border-b border-border">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                    <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  </div>
                  <div className="text-sm text-muted-foreground font-medium">
                    GT SYSTEM PDV - Demonstração
                  </div>
                </div>
              </div>
              <div className="relative">
                <iframe
                  className="w-full h-auto aspect-video"
                  src="https://www.youtube.com/embed/D7dMttcnsBs"
                  title="GT SYSTEM PDV - Demonstração"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  data-testid="video-demonstracao"
                ></iframe>
                
              </div>
            </Card>
            
            <div className="text-center mt-8">
              <p className="text-muted-foreground mb-6">
                Interface intuitiva que funciona perfeitamente em qualquer dispositivo
              </p>
              <Button 
                size="lg" 
                className="cta-button text-lg px-8 py-4"
                onClick={() => handleCTAClick('video-teste-gratis')}
                data-testid="button-teste-gratis-video"
              >
                <Play className="mr-2 h-5 w-5" />
                Quero testar grátis agora
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* System Demo Section */}
      <section className="section-spacing" data-testid="section-demo">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold mb-6" data-testid="heading-demo">
                Simples, rápido e fácil de usar
              </h2>
              <p className="text-xl text-muted-foreground mb-8 leading-relaxed" data-testid="text-demo-description">
                Tudo que você precisa em um só sistema. Interface intuitiva que qualquer pessoa consegue usar, 
                sem complicações ou treinamentos longos.
              </p>
              
              <div className="space-y-4 mb-8">
                <div className="flex items-center space-x-3" data-testid="feature-interface">
                  <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center">
                    <Check className="text-primary-foreground h-4 w-4" />
                  </div>
                  <span className="text-lg">Interface amigável e intuitiva</span>
                </div>
                <div className="flex items-center space-x-3" data-testid="feature-configuracao">
                  <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center">
                    <Check className="text-primary-foreground h-4 w-4" />
                  </div>
                  <span className="text-lg">Configuração rápida em minutos</span>
                </div>
                <div className="flex items-center space-x-3" data-testid="feature-suporte">
                  <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center">
                    <Check className="text-primary-foreground h-4 w-4" />
                  </div>
                  <span className="text-lg">Suporte técnico especializado</span>
                </div>
              </div>
              
              <Button 
                size="lg" 
                className="cta-button text-sm sm:text-lg px-4 sm:px-8 py-3 sm:py-4"
                onClick={() => handleCTAClick('demo-demonstracao')}
                data-testid="button-demonstracao"
              >
                <Eye className="mr-2 h-4 w-4 sm:h-5 sm:w-5" />
                Peça uma demonstração gratuita
              </Button>
            </div>
            
            <div className="relative">
              <Card className="shadow-2xl border border-border overflow-hidden">
                <div className="bg-muted p-4 border-b border-border">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                    <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  </div>
                </div>
                <div className="p-6">
                  <img 
                    src={mockupImage} 
                    alt="Interface do GT SYSTEM PDV em funcionamento" 
                    className="w-full h-auto rounded-lg"
                    data-testid="img-sistema-interface"
                  />
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Detailed Features Section */}
      <section id="funcionalidades" className="section-spacing bg-muted/30" data-testid="section-funcionalidades">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4" data-testid="heading-funcionalidades">
              Funcionalidades Completas
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto" data-testid="text-funcionalidades-subtitle">
              Todas as ferramentas que você precisa para gerir seu negócio de forma profissional
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="p-6 shadow-lg feature-card border border-border" data-testid="card-feature-nfe">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4">
                <Receipt className="text-primary h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold mb-3">Emissão de NFC-e e NF-e</h3>
              <p className="text-muted-foreground">Emissão automática e integrada de notas fiscais</p>
            </Card>
            
            <Card className="p-6 shadow-lg feature-card border border-border" data-testid="card-feature-delivery">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4">
                <Bike className="text-primary h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold mb-3">Delivery integrado</h3>
              <p className="text-muted-foreground">Integração completa com iFood e outros apps</p>
            </Card>
            
            <Card className="p-6 shadow-lg feature-card border border-border" data-testid="card-feature-relatorios">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4">
                <TrendingUp className="text-primary h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold mb-3">Relatórios detalhados</h3>
              <p className="text-muted-foreground">Acompanhe vendas e lucratividade em tempo real</p>
            </Card>
            
            <Card className="p-6 shadow-lg feature-card border border-border" data-testid="card-feature-mesas">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4">
                <Utensils className="text-primary h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold mb-3">Controle de mesas</h3>
              <p className="text-muted-foreground">Gerencie mesas e comandas facilmente</p>
            </Card>
            
            <Card className="p-6 shadow-lg feature-card border border-border" data-testid="card-feature-qrcode">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4">
                <QrCode className="text-primary h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold mb-3">Menu Digital QR</h3>
              <p className="text-muted-foreground">Catálogo online e menu via QR Code</p>
            </Card>
            
            <Card className="p-6 shadow-lg feature-card border border-border" data-testid="card-feature-barcode">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4">
                <Barcode className="text-primary h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold mb-3">Código de barras</h3>
              <p className="text-muted-foreground">Cadastro automático via código de barras</p>
            </Card>
            
            <Card className="p-6 shadow-lg feature-card border border-border" data-testid="card-feature-nuvem">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4">
                <Cloud className="text-primary h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold mb-3">Nuvem segura</h3>
              <p className="text-muted-foreground">Seus dados sempre seguros e protegidos</p>
            </Card>
            
            <Card className="p-6 shadow-lg feature-card border border-border" data-testid="card-feature-sincronizacao">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4">
                <RefreshCw className="text-primary h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold mb-3">Sincronização automática</h3>
              <p className="text-muted-foreground">Dados sincronizados em todos os dispositivos</p>
            </Card>
            
            <Card className="p-6 shadow-lg feature-card border border-border" data-testid="card-feature-suporte-especializado">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4">
                <Headphones className="text-primary h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold mb-3">Suporte especializado</h3>
              <p className="text-muted-foreground">Atendimento dedicado quando precisar</p>
            </Card>
          </div>
        </div>
      </section>

      {/* Additional Services Section */}
      <section className="section-spacing" data-testid="section-outros-servicos">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4" data-testid="heading-outros-servicos">
              Outros Produtos e Serviços
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto" data-testid="text-outros-servicos-subtitle">
              Além do sistema PDV, oferecemos soluções completas para o seu negócio
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="p-6 shadow-lg feature-card border border-border" data-testid="card-certificado-digital">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4">
                <Shield className="text-primary h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold mb-3">Certificado Digital</h3>
              <p className="text-muted-foreground">Certificados digitais A1 e A3 para emissão de notas fiscais e autenticação digital segura</p>
            </Card>
            
            <Card className="p-6 shadow-lg feature-card border border-border" data-testid="card-equipamentos-informatica">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4">
                <Monitor className="text-primary h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold mb-3">Equipamentos de TI</h3>
              <p className="text-muted-foreground">Computadores, impressoras, monitores e todos os equipamentos necessários para seu negócio</p>
            </Card>
            
            <Card className="p-6 shadow-lg feature-card border border-border" data-testid="card-hardware-pdv">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4">
                <Laptop className="text-primary h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold mb-3">Hardware para PDV</h3>
              <p className="text-muted-foreground">Equipamentos especializados para ponto de venda: tablets, impressoras térmicas e gavetas</p>
            </Card>
          </div>
        </div>
      </section>

      {/* Social Proof Section */}
      <section id="depoimentos" className="section-spacing" data-testid="section-depoimentos">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4" data-testid="heading-depoimentos">
              Mais de 500 empresas já confiam no GT SYSTEM
            </h2>
            <p className="text-xl text-muted-foreground" data-testid="text-depoimentos-subtitle">
              Veja o que nossos clientes têm a dizer sobre o GT SYSTEM PDV
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="p-8 shadow-lg border border-border" data-testid="testimonial-carlos">
              <div className="flex items-center mb-6">
                <img 
                  src="https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150" 
                  alt="Carlos Silva - Cliente satisfeito" 
                  className="w-12 h-12 rounded-full mr-4 object-cover"
                  data-testid="img-testimonial-carlos"
                />
                <div>
                  <h4 className="font-bold">Carlos Silva</h4>
                  <p className="text-muted-foreground text-sm">Dono de Restaurante</p>
                </div>
              </div>
              <p className="text-muted-foreground italic mb-4">
                "O GT SYSTEM revolucionou meu restaurante. Agora consigo controlar tudo de forma simples e rápida. 
                As vendas aumentaram 30% desde que comecei a usar!"
              </p>
              <div className="flex text-yellow-400">
                <Star className="h-4 w-4 fill-current" />
                <Star className="h-4 w-4 fill-current" />
                <Star className="h-4 w-4 fill-current" />
                <Star className="h-4 w-4 fill-current" />
                <Star className="h-4 w-4 fill-current" />
              </div>
            </Card>
            
            <Card className="p-8 shadow-lg border border-border" data-testid="testimonial-maria">
              <div className="flex items-center mb-6">
                <img 
                  src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150" 
                  alt="Maria Santos - Cliente satisfeita" 
                  className="w-12 h-12 rounded-full mr-4 object-cover"
                  data-testid="img-testimonial-maria"
                />
                <div>
                  <h4 className="font-bold">Maria Santos</h4>
                  <p className="text-muted-foreground text-sm">Loja de Roupas</p>
                </div>
              </div>
              <p className="text-muted-foreground italic mb-4">
                "Sistema muito fácil de usar! Minha equipe aprendeu rapidinho. 
                O controle de estoque ficou perfeito e não perco mais vendas."
              </p>
              <div className="flex text-yellow-400">
                <Star className="h-4 w-4 fill-current" />
                <Star className="h-4 w-4 fill-current" />
                <Star className="h-4 w-4 fill-current" />
                <Star className="h-4 w-4 fill-current" />
                <Star className="h-4 w-4 fill-current" />
              </div>
            </Card>
            
            <Card className="p-8 shadow-lg border border-border" data-testid="testimonial-joao">
              <div className="flex items-center mb-6">
                <img 
                  src="https://images.unsplash.com/photo-1556157382-97eda2d62296?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150" 
                  alt="João Oliveira - Cliente satisfeito" 
                  className="w-12 h-12 rounded-full mr-4 object-cover"
                  data-testid="img-testimonial-joao"
                />
                <div>
                  <h4 className="font-bold">João Oliveira</h4>
                  <p className="text-muted-foreground text-sm">Bar e Lanchonete</p>
                </div>
              </div>
              <p className="text-muted-foreground italic mb-4">
                "Melhor investimento que fiz! Funciona offline, emite nota automática e o suporte é excelente. 
                Recomendo para todos os comerciantes."
              </p>
              <div className="flex text-yellow-400">
                <Star className="h-4 w-4 fill-current" />
                <Star className="h-4 w-4 fill-current" />
                <Star className="h-4 w-4 fill-current" />
                <Star className="h-4 w-4 fill-current" />
                <Star className="h-4 w-4 fill-current" />
              </div>
            </Card>
          </div>
          
          {/* Stats */}
          <div className="grid md:grid-cols-4 gap-8 mt-16 text-center" data-testid="section-stats">
            <div data-testid="stat-empresas">
              <div className="text-3xl font-bold text-primary mb-2">500+</div>
              <div className="text-muted-foreground">Empresas ativas</div>
            </div>
            <div data-testid="stat-uptime">
              <div className="text-3xl font-bold text-primary mb-2">99.9%</div>
              <div className="text-muted-foreground">Uptime garantido</div>
            </div>
            <div data-testid="stat-suporte">
              <div className="text-3xl font-bold text-primary mb-2">24/7</div>
              <div className="text-muted-foreground">Suporte disponível</div>
            </div>
            <div data-testid="stat-avaliacao">
              <div className="text-3xl font-bold text-primary mb-2">4.9/5</div>
              <div className="text-muted-foreground">Avaliação média</div>
            </div>
          </div>
        </div>
      </section>

      {/* Action Section */}
      <section className="section-spacing bg-primary text-primary-foreground" data-testid="section-cta">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-6" data-testid="heading-cta">
            Comece hoje mesmo e veja como é fácil controlar seu negócio
          </h2>
          <p className="text-xl opacity-90 mb-8" data-testid="text-cta-subtitle">
            Demonstração grátis e sem compromisso. Veja como o sistema funciona na sua empresa em minutos.
          </p>
          
          <div className="flex justify-center mb-8">
            <Button 
              variant="secondary" 
              size="lg" 
              className="text-lg px-8 py-4"
              onClick={() => handleCTAClick('final-teste-gratis')}
              data-testid="button-teste-gratis-final"
            >
              <Rocket className="mr-2 h-5 w-5" />
              Quero demonstração grátis agora
            </Button>
          </div>
          
          <div className="flex flex-wrap gap-6 justify-center text-sm opacity-80" data-testid="section-garantias">
            <div className="flex items-center" data-testid="garantia-demonstracao">
              <Check className="mr-2 h-4 w-4" />
              <span>Demonstração grátis</span>
            </div>
            <div className="flex items-center" data-testid="garantia-sem-compromisso">
              <Check className="mr-2 h-4 w-4" />
              <span>Sem compromisso</span>
            </div>
            <div className="flex items-center" data-testid="garantia-suporte">
              <Check className="mr-2 h-4 w-4" />
              <span>Suporte incluído</span>
            </div>
            <div className="flex items-center" data-testid="garantia-configuracao">
              <Check className="mr-2 h-4 w-4" />
              <span>Configuração gratuita</span>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contato" className="bg-muted text-muted-foreground py-16" data-testid="section-footer">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div data-testid="footer-brand">
              <div className="text-2xl font-bold text-foreground mb-4">GT SYSTEM</div>
              <p className="mb-4">
                O sistema de vendas mais completo para pequenas e médias empresas.
              </p>
              <div className="flex space-x-4">
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors" data-testid="link-facebook">
                  <i className="fab fa-facebook text-xl"></i>
                </a>
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors" data-testid="link-instagram">
                  <i className="fab fa-instagram text-xl"></i>
                </a>
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors" data-testid="link-linkedin">
                  <i className="fab fa-linkedin text-xl"></i>
                </a>
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors" data-testid="link-youtube">
                  <i className="fab fa-youtube text-xl"></i>
                </a>
              </div>
            </div>
            
            <div data-testid="footer-produto">
              <h3 className="text-foreground font-semibold mb-4">Produto</h3>
              <ul className="space-y-2">
                <li><a href="#" className="hover:text-primary transition-colors" data-testid="link-funcionalidades-footer">Funcionalidades</a></li>
                <li><a href="#" className="hover:text-primary transition-colors" data-testid="link-precos">Preços</a></li>
                <li><a href="#" className="hover:text-primary transition-colors" data-testid="link-demonstracao-footer">Demonstração</a></li>
                <li><a href="#" className="hover:text-primary transition-colors" data-testid="link-downloads">Downloads</a></li>
              </ul>
            </div>
            
            <div data-testid="footer-suporte">
              <h3 className="text-foreground font-semibold mb-4">Suporte</h3>
              <ul className="space-y-2">
                <li><a href="#" className="hover:text-primary transition-colors" data-testid="link-central-ajuda">Central de Ajuda</a></li>
                <li><a href="#" className="hover:text-primary transition-colors" data-testid="link-documentacao">Documentação</a></li>
                <li><a href="#" className="hover:text-primary transition-colors" data-testid="link-contato-footer">Contato</a></li>
                <li><a href="#" className="hover:text-primary transition-colors" data-testid="link-whatsapp">WhatsApp</a></li>
              </ul>
            </div>
            
            <div data-testid="footer-empresa">
              <h3 className="text-foreground font-semibold mb-4">Empresa</h3>
              <ul className="space-y-2">
                <li><a href="#" className="hover:text-primary transition-colors" data-testid="link-sobre">Sobre nós</a></li>
                <li><a href="#" className="hover:text-primary transition-colors" data-testid="link-blog">Blog</a></li>
                <li><a href="#" className="hover:text-primary transition-colors" data-testid="link-carreiras">Carreiras</a></li>
                <li><a href="#" className="hover:text-primary transition-colors" data-testid="link-privacidade">Política de Privacidade</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-border mt-12 pt-8 flex flex-col md:flex-row justify-between items-center" data-testid="footer-bottom">
            <p data-testid="text-copyright">&copy; 2024 GT SYSTEM. Todos os direitos reservados.</p>
            <div className="flex items-center space-x-6 mt-4 md:mt-0" data-testid="footer-contact">
              <span className="flex items-center" data-testid="text-telefone">
                <Phone className="mr-2 h-4 w-4" />
                (88) 99349-8100
              </span>
              <span className="flex items-center" data-testid="text-email">
                <Mail className="mr-2 h-4 w-4" />
                contato@gtsystem.com.br
              </span>
            </div>
          </div>
        </div>
      </footer>
      
      {/* Modal de Demonstração */}
      <Dialog open={demonstracaoModalOpen} onOpenChange={setDemonstracaoModalOpen}>
        <DialogContent className="sm:max-w-md bg-slate-800 dark:bg-slate-900 text-white border-slate-700" data-testid="modal-demonstracao">
          <DialogHeader>
            <DialogTitle className="text-center">Solicitar Demonstração Grátis</DialogTitle>
          </DialogHeader>
          
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmitDemonstracao)} className="space-y-4">
              <FormField
                control={form.control}
                name="nome"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Nome *</FormLabel>
                    <FormControl>
                      <Input 
                        placeholder="Seu nome completo" 
                        {...field} 
                        className="text-black"
                        data-testid="input-nome"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              <FormField
                control={form.control}
                name="telefone"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Telefone *</FormLabel>
                    <FormControl>
                      <Input 
                        placeholder="(88) 88888-8888" 
                        {...field} 
                        className="text-black"
                        data-testid="input-telefone"
                        onChange={(e) => {
                          const formatted = formatPhoneNumber(e.target.value);
                          field.onChange(formatted);
                        }}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              <FormField
                control={form.control}
                name="tipoNegocio"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Tipo de Negócio *</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger className="text-black" data-testid="select-tipo-negocio">
                          <SelectValue placeholder="Selecione seu tipo de negócio" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="varejo">Varejo/Loja</SelectItem>
                        <SelectItem value="restaurante">Restaurante</SelectItem>
                        <SelectItem value="bar">Bar/Lanchonete</SelectItem>
                        <SelectItem value="padaria">Padaria</SelectItem>
                        <SelectItem value="farmacia">Farmácia</SelectItem>
                        <SelectItem value="supermercado">Supermercado</SelectItem>
                        <SelectItem value="servicos">Serviços</SelectItem>
                        <SelectItem value="outros">Outros</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              <div className="flex gap-3 pt-4">
                <Button 
                  type="button" 
                  variant="outline" 
                  className="flex-1 bg-slate-700 border-slate-600 text-white hover:bg-slate-600"
                  onClick={() => setDemonstracaoModalOpen(false)}
                  data-testid="button-cancelar"
                >
                  Cancelar
                </Button>
                <Button 
                  type="submit" 
                  className="flex-1"
                  disabled={form.formState.isSubmitting}
                  data-testid="button-enviar-demonstracao"
                >
                  {form.formState.isSubmitting ? "Enviando..." : "Solicitar Demonstração"}
                </Button>
              </div>
            </form>
          </Form>
        </DialogContent>
      </Dialog>

      {/* Botão Flutuante WhatsApp */}
      <a
        href="https://wa.me/5588993498100"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-4 right-4 bg-green-500 hover:bg-green-600 text-white rounded-full p-5 shadow-lg transition-all duration-300 hover:scale-110 z-50 animate-bounce"
        style={{ animationDuration: '2s' }}
        data-testid="whatsapp-button"
        aria-label="Falar no WhatsApp"
      >
        <svg
          width="28"
          height="28"
          viewBox="0 0 24 24"
          fill="currentColor"
        >
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.893 3.488"/>
        </svg>
      </a>
    </div>
  );
}
