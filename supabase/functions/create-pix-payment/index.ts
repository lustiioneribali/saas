import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const MAGICPAY_PUBLIC_KEY = Deno.env.get("MAGICPAY_PUBLIC_KEY");
    const MAGICPAY_SECRET_KEY = Deno.env.get("MAGICPAY_SECRET_KEY");
    const SUPABASE_URL = Deno.env.get("SUPABASE_URL");
    const SUPABASE_SERVICE_ROLE_KEY = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");

    if (!MAGICPAY_PUBLIC_KEY || !MAGICPAY_SECRET_KEY) {
      throw new Error("MagicPay keys not configured");
    }
    if (!SUPABASE_URL || !SUPABASE_SERVICE_ROLE_KEY) {
      throw new Error("Supabase config not found");
    }

    const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY);
    const body = await req.json();

    const {
      customer_name,
      customer_email,
      customer_phone,
      customer_cpf,
      address_cep,
      address_street,
      address_number,
      address_complement,
      address_neighborhood,
      address_city,
      address_state,
      items,
      subtotal,
      discount,
      shipping_cost,
      total,
    } = body;

    // Validate required fields
    if (!customer_name || !customer_phone || !customer_cpf || !total || !items?.length) {
      return new Response(
        JSON.stringify({ error: "Campos obrigatórios faltando" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // Create order in database first
    const { data: order, error: orderError } = await supabase
      .from("orders")
      .insert({
        customer_name,
        customer_email: customer_email || null,
        customer_phone,
        customer_cpf,
        address_cep,
        address_street,
        address_number,
        address_complement: address_complement || null,
        address_neighborhood,
        address_city,
        address_state,
        items,
        subtotal,
        discount: discount || 0,
        shipping_cost: shipping_cost || 0,
        total,
        payment_method: "pix",
        payment_status: "pending",
      })
      .select()
      .single();

    if (orderError) {
      console.error("Order creation error:", orderError);
      throw new Error(`Failed to create order: ${orderError.message}`);
    }

    // Call MagicPay API
    const auth =
      "Basic " + btoa(MAGICPAY_PUBLIC_KEY + ":" + MAGICPAY_SECRET_KEY);

    // Amount in cents
    const amountInCents = Math.round(total * 100);

    const payload = {
      amount: amountInCents,
      paymentMethod: "pix",
      pix: {
        expiresInDays: 1,
      },
      customer: {
        name: customer_name,
        email: customer_email || undefined,
        phone: customer_phone.replace(/\D/g, ""),
        document: {
          number: customer_cpf.replace(/\D/g, ""),
          type: "cpf",
        },
      },
      shipping: {
        name: customer_name,
        fee: shipping_cost ? Math.round(shipping_cost * 100) : 0,
        address: {
          street: address_street,
          streetNumber: address_number,
          complement: address_complement || undefined,
          neighborhood: address_neighborhood,
          city: address_city,
          state: address_state,
          zipCode: address_cep.replace(/\D/g, ""),
          country: "br",
        },
      },
      items: items.map((item: any) => ({
        title: item.name,
        unitPrice: Math.round(item.price * 100),
        quantity: item.quantity,
        tangible: true,
      })),
    };

    console.log("Calling MagicPay with payload:", JSON.stringify(payload));

    const response = await fetch(
      "https://api.gateway-magicpay.com/v1/transactions",
      {
        method: "POST",
        headers: {
          Authorization: auth,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      }
    );

    const data = await response.json();
    console.log("MagicPay response:", JSON.stringify(data));

    if (!response.ok) {
      // Update order with failed status and save API response for debugging
      await supabase
        .from("orders")
        .update({ payment_status: "failed", api_response: data })
        .eq("id", order.id);

      return new Response(
        JSON.stringify({
          error: "Falha ao gerar PIX",
          details: data,
        }),
        {
          status: response.status,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        }
      );
    }

    // Extract PIX data from response
    const pixCode = data?.pix?.qrcode || data?.pixQrCode || data?.qr_code || data?.pix?.code || "";
    const pixQrCodeImage = data?.pix?.qrcodeUrl || data?.pix?.qrcode_url || data?.pixQrCodeUrl || data?.qr_code_url || "";
    const transactionId = data?.id || data?.tid || data?.transactionId || "";

    // Update order with payment info and save API response
    await supabase
      .from("orders")
      .update({
        transaction_id: String(transactionId),
        pix_code: pixCode,
        pix_qr_code: pixQrCodeImage,
        payment_status: "awaiting_payment",
        api_response: data,
      })
      .eq("id", order.id);

    return new Response(
      JSON.stringify({
        success: true,
        orderId: order.id,
        pixCode,
        pixQrCodeImage,
        transactionId,
        rawResponse: data,
      }),
      {
        status: 200,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  } catch (error: unknown) {
    console.error("Error:", error);
    const msg = error instanceof Error ? error.message : "Unknown error";
    return new Response(JSON.stringify({ error: msg }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
