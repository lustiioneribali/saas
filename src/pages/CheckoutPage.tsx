import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, MapPin, User, Shield, Truck, ChevronDown, ChevronUp, Minus, Plus } from "lucide-react";
import { useCart } from "@/contexts/CartContext";
import { storeConfig } from "@/data/storeData";
import { supabase } from "@/integrations/supabase/client";

const CheckoutPage = () => {
  const navigate = useNavigate();
  const { items, totalPrice, updateQuantity, clearCart } = useCart();
  const [loading, setLoading] = useState(false);
  const [showSubtotalDetails, setShowSubtotalDetails] = useState(false);

  const [form, setForm] = useState({
    customer_name: "",
    customer_email: "",
    customer_phone: "",
    customer_cpf: "",
    address_cep: "",
    address_street: "",
    address_number: "",
    address_complement: "",
    address_neighborhood: "",
    address_city: "",
    address_state: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [showAddress, setShowAddress] = useState(true);

  const formatPrice = (price: number) =>
    price.toLocaleString("pt-BR", { minimumFractionDigits: 2 });

  const formatCPF = (value: string) => {
    const digits = value.replace(/\D/g, "").slice(0, 11);
    return digits
      .replace(/(\d{3})(\d)/, "$1.$2")
      .replace(/(\d{3})(\d)/, "$1.$2")
      .replace(/(\d{3})(\d{1,2})$/, "$1-$2");
  };

  const formatPhone = (value: string) => {
    const digits = value.replace(/\D/g, "").slice(0, 11);
    if (digits.length <= 10)
      return digits.replace(/(\d{2})(\d)/, "($1) $2").replace(/(\d{4})(\d)/, "$1-$2");
    return digits.replace(/(\d{2})(\d)/, "($1) $2").replace(/(\d{5})(\d)/, "$1-$2");
  };

  const formatCEP = (value: string) => {
    const digits = value.replace(/\D/g, "").slice(0, 8);
    return digits.replace(/(\d{5})(\d)/, "$1-$2");
  };

  const handleChange = (field: string, value: string) => {
    let formatted = value;
    if (field === "customer_cpf") formatted = formatCPF(value);
    if (field === "customer_phone") formatted = formatPhone(value);
    if (field === "address_cep") formatted = formatCEP(value);
    setForm((prev) => ({ ...prev, [field]: formatted }));
    setErrors((prev) => ({ ...prev, [field]: "" }));
  };

  const fetchAddress = async (cep: string) => {
    const digits = cep.replace(/\D/g, "");
    if (digits.length !== 8) return;
    try {
      const res = await fetch(`https://viacep.com.br/ws/${digits}/json/`);
      const data = await res.json();
      if (!data.erro) {
        setForm((prev) => ({
          ...prev,
          address_street: data.logradouro || "",
          address_neighborhood: data.bairro || "",
          address_city: data.localidade || "",
          address_state: data.uf || "",
        }));
        setShowAddress(true);
      }
    } catch {}
  };

  const totalOriginalPrice = items.reduce(
    (sum, item) => sum + item.product.originalPrice * item.quantity,
    0
  );
  const totalDiscount = totalOriginalPrice - totalPrice;
  const shippingCost = items.some((i) => i.product.freeShipping) ? 0 : 15;
  const finalTotal = totalPrice + shippingCost;

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.customer_name.trim()) e.customer_name = "Nome obrigatório";
    if (!form.customer_phone.trim() || form.customer_phone.replace(/\D/g, "").length < 10)
      e.customer_phone = "Telefone inválido";
    if (form.customer_cpf.replace(/\D/g, "").length !== 11) e.customer_cpf = "CPF inválido";
    if (form.address_cep.replace(/\D/g, "").length !== 8) e.address_cep = "CEP inválido";
    if (!form.customer_email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.customer_email.trim()))
      e.customer_email = "E-mail inválido";
    if (!form.address_street.trim()) e.address_street = "Endereço obrigatório";
    if (!form.address_number.trim()) e.address_number = "Número obrigatório";
    if (!form.address_neighborhood.trim()) e.address_neighborhood = "Bairro obrigatório";
    if (!form.address_city.trim()) e.address_city = "Cidade obrigatória";
    if (!form.address_state.trim()) e.address_state = "Estado obrigatório";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async () => {
    if (!validate() || loading) return;
    setLoading(true);

    try {
      const payload = {
        ...form,
        customer_cpf: form.customer_cpf.replace(/\D/g, ""),
        customer_phone: form.customer_phone.replace(/\D/g, ""),
        address_cep: form.address_cep.replace(/\D/g, ""),
        items: items.map((item) => ({
          slug: item.product.slug,
          name: item.product.name,
          price: item.product.price,
          originalPrice: item.product.originalPrice,
          quantity: item.quantity,
          image: item.variant?.image || item.product.images[0],
          variant: item.variant?.name || null,
        })),
        subtotal: totalPrice,
        discount: totalDiscount,
        shipping_cost: shippingCost,
        total: finalTotal,
      };

      const { data, error } = await supabase.functions.invoke("create-pix-payment", {
        body: payload,
      });

      if (error) throw error;
      if (data?.error) throw new Error(data.error);

      // Navigate to PIX payment page
      navigate(`/pagamento-pix/${data.orderId}`, {
        state: {
          pixCode: data.pixCode,
          pixQrCodeImage: data.pixQrCodeImage,
          orderId: data.orderId,
          total: finalTotal,
          customerName: form.customer_name,
        },
      });
    } catch (err: any) {
      console.error("Checkout error:", err);
      alert("Erro ao processar pagamento. Tente novamente.");
    } finally {
      setLoading(false);
    }
  };

  // Redirect if cart is empty
  if (items.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-secondary">
        <div className="text-center p-6">
          <p className="text-muted-foreground mb-4">Seu carrinho está vazio</p>
          <button
            onClick={() => navigate("/")}
            className="bg-primary text-primary-foreground px-6 py-2 rounded-full"
          >
            Voltar à loja
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-secondary pb-32">
      {/* Header */}
      <div className="bg-background sticky top-0 z-40 border-b border-border">
        <div className="flex items-center gap-3 px-4 py-3">
          <button onClick={() => navigate(-1)}>
            <ArrowLeft className="w-6 h-6 text-foreground" />
          </button>
          <div className="flex-1 text-center">
            <h1 className="font-bold text-foreground">Resumo do pedido</h1>
            <p className="text-xs text-tiktok-green flex items-center justify-center gap-1">
              <Shield className="w-3 h-3" /> Seus dados estão seguros conosco
            </p>
          </div>
          <div className="w-6" />
        </div>
      </div>

      {/* Address Section */}
      <div className="bg-background mb-2 p-4">
        <div className="flex items-center gap-2 mb-3">
          <MapPin className="w-4 h-4 text-muted-foreground" />
          <span className="font-medium text-foreground">Endereço de envio</span>
        </div>

        <div className="space-y-3">
          <div>
      <input
              placeholder="CEP *"
              value={form.address_cep}
              onChange={(e) => handleChange("address_cep", e.target.value)}
              onBlur={() => fetchAddress(form.address_cep)}
              inputMode="numeric"
              className="w-full bg-secondary rounded-lg px-3 py-2.5 text-[16px] text-foreground placeholder:text-muted-foreground outline-none"
            />
            {errors.address_cep && <p className="text-xs text-destructive mt-1">{errors.address_cep}</p>}
          </div>

          {(showAddress || form.address_street) && (
            <>
              <div>
                <input
                  placeholder="Rua / Avenida *"
                  value={form.address_street}
                  onChange={(e) => handleChange("address_street", e.target.value)}
                  className="w-full bg-secondary rounded-lg px-3 py-2.5 text-[16px] text-foreground placeholder:text-muted-foreground outline-none"
                />
                {errors.address_street && <p className="text-xs text-destructive mt-1">{errors.address_street}</p>}
              </div>
              <div className="flex gap-2">
                <div className="w-1/3">
                  <input
                    placeholder="Número *"
                    value={form.address_number}
                    onChange={(e) => handleChange("address_number", e.target.value)}
                    className="w-full bg-secondary rounded-lg px-3 py-2.5 text-[16px] text-foreground placeholder:text-muted-foreground outline-none"
                  />
                  {errors.address_number && <p className="text-xs text-destructive mt-1">{errors.address_number}</p>}
                </div>
                <input
                  placeholder="Complemento (opcional)"
                  value={form.address_complement}
                  onChange={(e) => handleChange("address_complement", e.target.value)}
                  className="flex-1 bg-secondary rounded-lg px-3 py-2.5 text-[16px] text-foreground placeholder:text-muted-foreground outline-none"
                />
              </div>
              <div>
                <input
                  placeholder="Bairro *"
                  value={form.address_neighborhood}
                  onChange={(e) => handleChange("address_neighborhood", e.target.value)}
                  className="w-full bg-secondary rounded-lg px-3 py-2.5 text-[16px] text-foreground placeholder:text-muted-foreground outline-none"
                />
                {errors.address_neighborhood && <p className="text-xs text-destructive mt-1">{errors.address_neighborhood}</p>}
              </div>
              <div className="flex gap-2">
                <div className="flex-1">
                  <input
                    placeholder="Cidade *"
                    value={form.address_city}
                    onChange={(e) => handleChange("address_city", e.target.value)}
                    className="w-full bg-secondary rounded-lg px-3 py-2.5 text-[16px] text-foreground placeholder:text-muted-foreground outline-none"
                  />
                  {errors.address_city && <p className="text-xs text-destructive mt-1">{errors.address_city}</p>}
                </div>
                <div>
                  <input
                    placeholder="UF *"
                    value={form.address_state}
                    onChange={(e) => handleChange("address_state", e.target.value.toUpperCase().slice(0, 2))}
                    className="w-16 bg-secondary rounded-lg px-3 py-2.5 text-[16px] text-foreground placeholder:text-muted-foreground outline-none text-center"
                  />
                  {errors.address_state && <p className="text-xs text-destructive mt-1">{errors.address_state}</p>}
                </div>
              </div>
            </>
          )}
        </div>
      </div>

      {/* CPF & Personal Info */}
      <div className="bg-background mb-2 p-4">
        <div className="flex items-center gap-2 mb-3">
          <User className="w-4 h-4 text-muted-foreground" />
          <span className="font-medium text-foreground">Dados pessoais</span>
        </div>
        <div className="space-y-3">
          <div>
            <input
              placeholder="Nome completo *"
              value={form.customer_name}
              onChange={(e) => handleChange("customer_name", e.target.value)}
              className="w-full bg-secondary rounded-lg px-3 py-2.5 text-[16px] text-foreground placeholder:text-muted-foreground outline-none"
            />
            {errors.customer_name && <p className="text-xs text-destructive mt-1">{errors.customer_name}</p>}
          </div>
          <div>
            <input
              placeholder="CPF *"
              value={form.customer_cpf}
              onChange={(e) => handleChange("customer_cpf", e.target.value)}
              inputMode="numeric"
              className="w-full bg-secondary rounded-lg px-3 py-2.5 text-[16px] text-foreground placeholder:text-muted-foreground outline-none"
            />
            {errors.customer_cpf && <p className="text-xs text-destructive mt-1">{errors.customer_cpf}</p>}
          </div>
          <div>
            <input
              placeholder="Telefone / WhatsApp *"
              value={form.customer_phone}
              onChange={(e) => handleChange("customer_phone", e.target.value)}
              inputMode="tel"
              className="w-full bg-secondary rounded-lg px-3 py-2.5 text-[16px] text-foreground placeholder:text-muted-foreground outline-none"
            />
            {errors.customer_phone && <p className="text-xs text-destructive mt-1">{errors.customer_phone}</p>}
          </div>
          <div>
            <input
              placeholder="E-mail *"
              type="email"
              value={form.customer_email}
              onChange={(e) => handleChange("customer_email", e.target.value)}
              inputMode="email"
              className="w-full bg-secondary rounded-lg px-3 py-2.5 text-[16px] text-foreground placeholder:text-muted-foreground outline-none"
            />
            {errors.customer_email && <p className="text-xs text-destructive mt-1">{errors.customer_email}</p>}
          </div>
        </div>
      </div>

      {/* Product Section */}
      <div className="bg-background mb-2 p-4">
        <div className="flex items-center justify-between mb-3">
          <span className="font-bold text-foreground">{storeConfig.name}</span>
          <span className="text-xs text-muted-foreground">Adicionar nota &gt;</span>
        </div>

        {items.map((item, idx) => {
          const discountPct = Math.round(
            (1 - item.product.price / item.product.originalPrice) * 100
          );
          return (
            <div
              key={`${item.product.slug}-${item.variant?.id || idx}`}
              className="flex gap-3 mb-3"
            >
              <div className="w-20 h-20 rounded-lg overflow-hidden flex-shrink-0 bg-secondary">
                <img
                  src={item.variant?.image || item.product.images[0]}
                  alt={item.product.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm text-foreground line-clamp-2">{item.product.name}</p>
                {item.product.isFlashSale && (
                  <span className="text-xs text-primary font-medium">⚡ Oferta Relâmpago</span>
                )}
                {item.product.freeShipping && (
                  <p className="text-xs text-tiktok-green">
                    <Truck className="w-3 h-3 inline mr-0.5" />
                    Devolução gratuita
                  </p>
                )}
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-primary font-bold text-sm">
                    R$ {formatPrice(item.product.price)}
                  </span>
                  <span className="text-muted-foreground line-through text-xs">
                    R$ {formatPrice(item.product.originalPrice)}
                  </span>
                  <span className="text-primary text-xs">-{discountPct}%</span>
                </div>
              </div>
              <div className="flex items-center gap-1 self-end">
                <button
                  onClick={() =>
                    updateQuantity(item.product.slug, item.quantity - 1, item.variant?.id)
                  }
                  className="w-7 h-7 border border-border rounded flex items-center justify-center"
                >
                  <Minus className="w-3 h-3 text-muted-foreground" />
                </button>
                <span className="w-8 text-center text-sm text-foreground">{item.quantity}</span>
                <button
                  onClick={() =>
                    updateQuantity(item.product.slug, item.quantity + 1, item.variant?.id)
                  }
                  className="w-7 h-7 border border-border rounded flex items-center justify-center"
                >
                  <Plus className="w-3 h-3 text-muted-foreground" />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Discount Badge */}
      {totalDiscount > 0 && (
        <div className="bg-background mb-2 p-4 flex items-center justify-between">
          <span className="text-sm font-medium text-foreground flex items-center gap-1">
            🏷️ Desconto do Verde Lar
          </span>
          <span className="text-primary font-medium text-sm">
            - R$ {formatPrice(totalDiscount)}
          </span>
        </div>
      )}

      {/* Order Summary */}
      <div className="bg-background mb-2 p-4">
        <h3 className="font-bold text-foreground mb-3">Resumo do pedido</h3>

        <button
          onClick={() => setShowSubtotalDetails(!showSubtotalDetails)}
          className="flex items-center justify-between w-full mb-2"
        >
          <span className="text-sm text-foreground flex items-center gap-1">
            Subtotal do produto
            {showSubtotalDetails ? (
              <ChevronUp className="w-3 h-3" />
            ) : (
              <ChevronDown className="w-3 h-3" />
            )}
          </span>
          <span className="text-sm text-foreground">R$ {formatPrice(totalPrice)}</span>
        </button>

        {showSubtotalDetails && (
          <div className="pl-4 space-y-1 mb-2">
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>Preço original</span>
              <span>R$ {formatPrice(totalOriginalPrice)}</span>
            </div>
            <div className="flex justify-between text-xs text-primary">
              <span>Desconto no produto</span>
              <span>- R$ {formatPrice(totalDiscount)}</span>
            </div>
          </div>
        )}

        {shippingCost > 0 && (
          <div className="flex justify-between text-sm mb-2">
            <span className="text-muted-foreground">Frete</span>
            <span className="text-foreground">R$ {formatPrice(shippingCost)}</span>
          </div>
        )}

        <div className="border-t border-border pt-3 flex justify-between">
          <span className="font-bold text-foreground">Total</span>
          <div className="text-right">
            <span className="font-bold text-primary text-lg">R$ {formatPrice(finalTotal)}</span>
            <p className="text-xs text-muted-foreground">Impostos inclusos</p>
          </div>
        </div>
      </div>

      {/* Savings Banner */}
      {totalDiscount > 0 && (
        <div className="bg-tiktok-green/10 mx-4 rounded-lg p-3 mb-4 flex items-center gap-2">
          <span className="text-lg">😊</span>
          <span className="text-sm text-tiktok-green">
            Você está economizando R$ {formatPrice(totalDiscount)} nesse pedido.
          </span>
        </div>
      )}

      {/* Payment Method Info */}
      <div className="bg-background mb-2 p-4">
        <h3 className="font-bold text-foreground mb-3">Forma de pagamento</h3>
        <div className="flex items-center gap-3 p-3 border-2 border-primary rounded-lg">
          <svg viewBox="0 0 512 512" className="w-8 h-8" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M112.57 0L256 143.43 399.43 0 512 112.57 368.57 256 512 399.43 399.43 512 256 368.57 112.57 512 0 399.43 143.43 256 0 112.57z" fill="#32BCAD"/>
          </svg>
          <div>
            <span className="font-medium text-foreground">Pix</span>
            <p className="text-xs text-tiktok-green">Pagamento instantâneo</p>
          </div>
          <div className="ml-auto w-5 h-5 rounded-full border-2 border-primary flex items-center justify-center">
            <div className="w-3 h-3 rounded-full bg-primary" />
          </div>
        </div>
      </div>

      {/* Terms */}
      <div className="px-4 py-3 text-xs text-muted-foreground">
        Ao fazer um pedido, você concorda com os{" "}
        <strong className="text-foreground">Termos de uso e venda do Verde Lar</strong> e reconhece
        que leu e concordou com a{" "}
        <strong className="text-foreground">Política de privacidade</strong>.
      </div>

      {/* Bottom Bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-background border-t border-border p-4 pb-6 z-50">
        <div className="flex items-center justify-between mb-2">
          <span className="font-bold text-foreground">
            Total ({items.reduce((s, i) => s + i.quantity, 0)} item)
          </span>
          <span className="text-primary font-bold text-lg">R$ {formatPrice(finalTotal)}</span>
        </div>
        <button
          onClick={handleSubmit}
          disabled={loading}
          className="w-full bg-primary text-primary-foreground py-4 rounded-full font-medium text-center disabled:opacity-60"
        >
          {loading ? "Processando..." : "Fazer pedido"}
        </button>
      </div>
    </div>
  );
};

export default CheckoutPage;
