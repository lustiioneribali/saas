import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { CheckCircle, Package, ArrowRight } from "lucide-react";
import { storeConfig } from "@/data/storeData";

const ThankYouPage = () => {
  const { orderId } = useParams();
  const navigate = useNavigate();
  const [thankYouUrl, setThankYouUrl] = useState<string>("");

  // If there's an external thank you URL configured, redirect
  useEffect(() => {
    if (thankYouUrl) {
      const timer = setTimeout(() => {
        window.location.href = thankYouUrl;
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [thankYouUrl]);

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6">
      {/* Success Icon */}
      <div className="w-20 h-20 rounded-full bg-tiktok-green/10 flex items-center justify-center mb-6">
        <CheckCircle className="w-12 h-12 text-tiktok-green" />
      </div>

      {/* Logo */}
      <img
        src={storeConfig.logo}
        alt={storeConfig.name}
        className="w-12 h-12 rounded-full mb-4"
      />

      <h1 className="text-2xl font-bold text-foreground mb-2">Pedido confirmado! 🎉</h1>

      <p className="text-muted-foreground text-center mb-6 max-w-sm">
        Obrigado pela sua compra! Seu pedido foi recebido e está sendo processado.
      </p>

      {orderId && (
        <div className="bg-secondary rounded-xl p-4 mb-6 w-full max-w-sm">
          <div className="flex items-center gap-3 mb-2">
            <Package className="w-5 h-5 text-primary" />
            <span className="font-medium text-foreground">Código do pedido</span>
          </div>
          <p className="text-xs text-muted-foreground font-mono break-all">{orderId}</p>
        </div>
      )}

      <div className="space-y-3 w-full max-w-sm">
        <button
          onClick={() => navigate("/")}
          className="w-full bg-primary text-primary-foreground py-4 rounded-full font-medium flex items-center justify-center gap-2"
        >
          Continuar comprando <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {thankYouUrl && (
        <p className="text-xs text-muted-foreground mt-4">
          Redirecionando em 5 segundos...
        </p>
      )}
    </div>
  );
};

export default ThankYouPage;
