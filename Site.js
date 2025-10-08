import { useState, useEffect } from "react";
import Header from "@/components/Header";
import CategoryFilter from "@/components/CategoryFilter";
import ProductCard from "@/components/ProductCard";
import { Button } from "@/components/ui/button";
import { Sparkles, Shield, Zap } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import heroImage from "@/assets/hero-image.jpg";

interface Product {
  id: string;
  title: string;
  images: string[];
  location: string;
  condition: string;
  category: string;
  profiles: {
    username: string;
  };
}

const Index = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      const { data, error } = await supabase
        .from("products")
        .select(`
          id,
          title,
          images,
          location,
          condition,
          category,
          profiles (
            username
          )
        `)
        .eq("is_active", true)
        .order("created_at", { ascending: false })
        .limit(6);

      if (!error && data) {
        setProducts(data as unknown as Product[]);
      }
      setLoading(false);
    };

    fetchProducts();
  }, []);
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-hero py-20 md:py-32">
        <div className="container relative z-10">
          <div className="grid gap-8 md:grid-cols-2 items-center">
            <div className="space-y-6 animate-fade-in">
              <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight">
                Troque o que você não usa por algo que você{" "}
                <span className="text-accent">ama</span>
              </h1>
              <p className="text-lg md:text-xl text-white/90">
                Plataforma de trocas diretas. Sem dinheiro, sem complicação. 
                Apenas pessoas trocando coisas incríveis!
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button 
                  size="lg" 
                  className="bg-white text-primary hover:bg-white/90 text-lg px-8"
                  onClick={() => user ? navigate("/new-product") : navigate("/auth")}
                >
                  Começar a trocar
                </Button>
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10 text-lg px-8">
                  Como funciona
                </Button>
              </div>
            </div>
            <div className="relative animate-scale-in hidden md:block">
              <img 
                src={heroImage} 
                alt="Pessoas trocando itens" 
                className="rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-muted/30">
        <div className="container">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center space-y-3 p-6 rounded-2xl bg-background shadow-card hover:shadow-card-hover transition-all">
              <div className="w-14 h-14 mx-auto rounded-full bg-gradient-primary flex items-center justify-center">
                <Sparkles className="h-7 w-7 text-white" />
              </div>
              <h3 className="text-xl font-bold">Sistema de Match</h3>
              <p className="text-muted-foreground">
                Encontre produtos que combinam com o que você quer trocar
              </p>
            </div>
            <div className="text-center space-y-3 p-6 rounded-2xl bg-background shadow-card hover:shadow-card-hover transition-all">
              <div className="w-14 h-14 mx-auto rounded-full bg-gradient-secondary flex items-center justify-center">
                <Shield className="h-7 w-7 text-white" />
              </div>
              <h3 className="text-xl font-bold">100% Seguro</h3>
              <p className="text-muted-foreground">
                Sistema de avaliações e reputação para garantir boas trocas
              </p>
            </div>
            <div className="text-center space-y-3 p-6 rounded-2xl bg-background shadow-card hover:shadow-card-hover transition-all">
              <div className="w-14 h-14 mx-auto rounded-full bg-gradient-accent flex items-center justify-center">
                <Zap className="h-7 w-7 text-white" />
              </div>
              <h3 className="text-xl font-bold">Rápido e Fácil</h3>
              <p className="text-muted-foreground">
                Publique em segundos e comece a trocar agora mesmo
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="py-16">
        <div className="container space-y-8">
          <div className="space-y-2">
            <h2 className="text-3xl md:text-4xl font-bold">
              Produtos disponíveis para troca
            </h2>
            <p className="text-muted-foreground text-lg">
              Explore itens incríveis e encontre o match perfeito
            </p>
          </div>

          <CategoryFilter />

          {loading ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground">Carregando produtos...</p>
            </div>
          ) : products.length === 0 ? (
            <div className="text-center py-12 space-y-4">
              <p className="text-muted-foreground">Ainda não há produtos disponíveis</p>
              <Button 
                onClick={() => navigate("/new-product")}
                className="bg-gradient-primary hover:opacity-90"
              >
                Seja o primeiro a anunciar
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.map((product) => (
                <ProductCard
                  key={product.id}
                  id={product.id}
                  title={product.title}
                  images={product.images}
                  location={product.location}
                  condition={product.condition}
                  category={product.category}
                  profiles={product.profiles}
                />
              ))}
            </div>
          )}

          <div className="text-center pt-8">
            <Button size="lg" variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground">
              Ver mais produtos
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-hero">
        <div className="container text-center space-y-6">
          <h2 className="text-3xl md:text-5xl font-bold text-white">
            Pronto para começar a trocar?
          </h2>
          <p className="text-xl text-white/90 max-w-2xl mx-auto">
            Junte-se a milhares de pessoas que já descobriram uma forma mais 
            sustentável e divertida de renovar seus pertences
          </p>
          <Button 
            size="lg" 
            className="bg-white text-primary hover:bg-white/90 text-lg px-8"
            onClick={() => navigate("/auth")}
          >
            Criar conta grátis
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t">
        <div className="container">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center space-x-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-primary">
                <Sparkles className="h-5 w-5 text-white" />
              </div>
              <span className="text-xl font-bold bg-gradient-primary bg-clip-text text-transparent">
                SwapMatch
              </span>
            </div>
            <p className="text-sm text-muted-foreground">
              © 2025 SwapMatch. Trocas inteligentes, sem complicação.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
