import { useState, useEffect } from "react";
import { useParams, useLocation, useNavigate } from "react-router-dom";
import { ArrowLeft, Copy, Check, Clock, HelpCircle, ChevronDown, ChevronUp } from "lucide-react";
import { QRCodeSVG } from "qrcode.react";
import { supabase } from "@/integrations/supabase/client";
import { useCart } from "@/contexts/CartContext";

const PixPaymentPage = () => {
  const { orderId } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const { clearCart } = useCart();

  const state = location.state as {
    pixCode?: string;
    pixQrCodeImage?: string;
    total?: number;
    customerName?: string;
  } | null;

  const [copied, setCopied] = useState(false);
  const [showTutorial, setShowTutorial] = useState(false);
  const [paymentStatus, setPaymentStatus] = useState("awaiting_payment");
  const [timeLeft, setTimeLeft] = useState(30 * 60); // 30 minutes

  const pixCode = state?.pixCode || "";
  const pixQrCodeImage = state?.pixQrCodeImage || "";
  const total = state?.total || 0;

  const formatPrice = (price: number) =>
    price.toLocaleString("pt-BR", { minimumFractionDigits: 2 });

  // Timer countdown
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 0) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Poll payment status
  useEffect(() => {
    if (!orderId) return;
    const interval = setInterval(async () => {
      try {
        const { data } = await supabase.functions.invoke("check-payment-status", {
          body: null,
          method: "GET",
          headers: {},
        });
        // Use query params approach
        const res = await fetch(
          `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/check-payment-status?orderId=${orderId}`,
          {
            headers: {
              apikey: import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY,
            },
          }
        );
        const orderData = await res.json();

        if (orderData?.payment_status === "paid") {
          setPaymentStatus("paid");
          clearCart();
          clearInterval(interval);
          // Redirect to thank you page
          setTimeout(() => {
            navigate(`/obrigado/${orderId}`);
          }, 2000);
        }
      } catch {}
    }, 5000);

    return () => clearInterval(interval);
  }, [orderId, navigate, clearCart]);

  const handleCopy = async () => {
    if (!pixCode) return;
    try {
      await navigator.clipboard.writeText(pixCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    } catch {
      // Fallback
      const textarea = document.createElement("textarea");
      textarea.value = pixCode;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    }
  };

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  if (paymentStatus === "paid") {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6">
        <div className="text-6xl mb-4">✅</div>
        <h1 className="text-xl font-bold text-foreground mb-2">Pagamento confirmado!</h1>
        <p className="text-muted-foreground text-center">Redirecionando...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-secondary pb-8">
      {/* Header */}
      <div className="bg-background sticky top-0 z-40 border-b border-border">
        <div className="flex items-center gap-3 px-4 py-3">
          <button onClick={() => navigate(-1)}>
            <ArrowLeft className="w-6 h-6 text-foreground" />
          </button>
          <div className="flex-1 text-center">
            <h1 className="font-bold text-foreground">Pagamento PIX</h1>
          </div>
          <div className="w-6" />
        </div>
      </div>

      {/* Timer */}
      <div className="bg-primary/10 p-3 flex items-center justify-center gap-2">
        <Clock className="w-4 h-4 text-primary" />
        <span className="text-sm text-primary font-medium">
          Pague em até {String(minutes).padStart(2, "0")}:{String(seconds).padStart(2, "0")}
        </span>
      </div>

      {/* Total */}
      <div className="bg-background p-4 mb-2">
        <div className="flex items-center justify-between">
          <span className="text-muted-foreground">Valor total</span>
          <span className="text-xl font-bold text-primary">R$ {formatPrice(total)}</span>
        </div>
      </div>

      {/* QR Code */}
      <div className="bg-background p-6 mb-2 flex flex-col items-center">
        <h2 className="font-bold text-foreground mb-4">Escaneie o QR Code</h2>

        {pixQrCodeImage ? (
          <img
            src={pixQrCodeImage}
            alt="QR Code PIX"
            className="w-56 h-56 rounded-lg mb-4"
          />
        ) : pixCode ? (
          <div className="bg-white p-3 rounded-lg mb-4">
            <QRCodeSVG value={pixCode} size={208} level="M" />
          </div>
        ) : (
          <div className="w-56 h-56 bg-secondary rounded-lg flex items-center justify-center mb-4 animate-pulse">
            <span className="text-muted-foreground">Carregando...</span>
          </div>
        )}

        <p className="text-xs text-muted-foreground text-center mb-4">
          Abra o app do seu banco e escaneie o QR Code acima
        </p>
      </div>

      {/* Copy Code */}
      {pixCode && (
        <div className="bg-background p-4 mb-2">
          <h3 className="font-medium text-foreground mb-2">Ou copie o código PIX</h3>
          <div className="bg-secondary rounded-lg p-3 mb-3">
            <p className="text-xs text-muted-foreground break-all font-mono leading-relaxed">
              {pixCode.length > 100 ? pixCode.slice(0, 100) + "..." : pixCode}
            </p>
          </div>
          <button
            onClick={handleCopy}
            className="w-full bg-primary text-primary-foreground py-3 rounded-full font-medium flex items-center justify-center gap-2"
          >
            {copied ? (
              <>
                <Check className="w-5 h-5" /> Código copiado!
              </>
            ) : (
              <>
                <Copy className="w-5 h-5" /> Copiar código PIX
              </>
            )}
          </button>
        </div>
      )}

      {/* Tutorial */}
      <div className="bg-background p-4 mb-2">
        <button
          onClick={() => setShowTutorial(!showTutorial)}
          className="flex items-center justify-between w-full"
        >
          <span className="font-medium text-foreground flex items-center gap-2">
            <HelpCircle className="w-4 h-4 text-muted-foreground" />
            Como pagar com PIX?
          </span>
          {showTutorial ? (
            <ChevronUp className="w-5 h-5 text-muted-foreground" />
          ) : (
            <ChevronDown className="w-5 h-5 text-muted-foreground" />
          )}
        </button>

        {showTutorial && (
          <div className="mt-4 space-y-4">
            <div className="flex items-start gap-3">
              <div className="w-7 h-7 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold flex-shrink-0">
                1
              </div>
              <div>
                <p className="text-sm font-medium text-foreground">Abra o app do seu banco</p>
                <p className="text-xs text-muted-foreground">
                  Acesse a área PIX no aplicativo do seu banco ou carteira digital
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-7 h-7 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold flex-shrink-0">
                2
              </div>
              <div>
                <p className="text-sm font-medium text-foreground">Escaneie ou cole o código</p>
                <p className="text-xs text-muted-foreground">
                  Use a câmera para ler o QR Code ou cole o código copiado na opção "PIX Copia e
                  Cola"
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-7 h-7 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold flex-shrink-0">
                3
              </div>
              <div>
                <p className="text-sm font-medium text-foreground">Confirme o pagamento</p>
                <p className="text-xs text-muted-foreground">
                  Revise os dados e confirme. O pagamento é processado na hora!
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Status */}
      <div className="px-4 py-3 text-center">
        <p className="text-xs text-muted-foreground">
          ⏳ Aguardando confirmação do pagamento...
        </p>
        <p className="text-xs text-muted-foreground mt-1">
          O status será atualizado automaticamente
        </p>
      </div>
    </div>
  );
};

export default PixPaymentPage;
