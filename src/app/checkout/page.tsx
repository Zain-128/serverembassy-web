"use client";

import { FormEvent, useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "motion/react";
import {
  ArrowRight,
  CheckCircle2,
  CreditCard,
  Landmark,
  Lock,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  Tag,
  Truck,
} from "lucide-react";
import { loadStripe } from "@stripe/stripe-js";
import {
  Elements,
  CardElement,
  useStripe,
  useElements,
} from "@stripe/react-stripe-js";
import FreeShippingBar from "@/components/FreeShippingBar";
import { formatMoney } from "@/lib/format";
import {
  useCreateOrderMutation,
  useCreatePaymentIntentMutation,
  useGetShippingRatesMutation,
  useValidateCouponMutation,
} from "@/store/storeApi";
import { useAppSelector } from "@/store";
import type { CustomerOrder, ShippingRateOption, ShippingRatesResponse } from "@/types/store";
import { useCart } from "@/lib/cart";
import { useToast } from "@/components/Toast";
import { SelectField, TextField } from "@/components/ui/fields";
import { StateBox } from "@/components/ui/States";
import PageBanner from "@/components/ui/PageBanner";
import CheckoutSteps from "@/components/ui/CheckoutSteps";

const SHIPPING_COUNTRIES = [
  { code: "US", label: "United States (US)" },
  { code: "CA", label: "Canada (CA)" },
  { code: "GB", label: "United Kingdom (GB)" },
  { code: "DE", label: "Germany (DE)" },
  { code: "AE", label: "United Arab Emirates (AE)" },
  { code: "AU", label: "Australia (AU)" },
  { code: "FR", label: "France (FR)" },
  { code: "NL", label: "Netherlands (NL)" },
  { code: "SG", label: "Singapore (SG)" },
  { code: "JP", label: "Japan (JP)" },
];

const stripePublishableKey =
  process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY ||
  "pk_test_51R43eyA23918KXk8Ap5QD7vlZ1OlLHekYx1ioxYWDHSKVdS0m9DxZUbA9G3kmMwuPc1HQXP1CGfT5oJH2EB8Lqz400o8shus1V";

const stripePromise = loadStripe(stripePublishableKey);

type PaymentOption = {
  id: "stripe" | "wire";
  label: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
  badge?: string;
  desc: string;
};

const paymentOptions: readonly PaymentOption[] = [
  {
    id: "stripe",
    label: "Credit / Debit Card (Stripe)",
    icon: CreditCard,
    badge: "Instant Confirmation",
    desc: "Pay securely with Visa, MasterCard, Amex, or Discover via Stripe 256-bit encryption.",
  },
  {
    id: "wire",
    label: "Bank Wire / ACH Transfer (B2B)",
    icon: Landmark,
    badge: "Enterprise",
    desc: "Corporate ACH or domestic/international bank wire. Pro-forma invoice & wiring coordinates generated upon order.",
  },
];

type PaymentMethodId = PaymentOption["id"];

function CheckoutForm() {
  const stripe = useStripe();
  const elements = useElements();
  const { lines, subtotal, shipping, settings, clear } = useCart();
  const loggedInCustomer = useAppSelector((s) => s.auth.customer);
  const customerId = loggedInCustomer?.id;
  const router = useRouter();
  const toast = useToast().toast;

  const [method, setMethod] = useState<PaymentMethodId>("stripe");
  const [orderNumber, setOrderNumber] = useState<string | null>(null);
  const [bookedOrder, setBookedOrder] = useState<CustomerOrder | null>(null);
  const [coupon, setCoupon] = useState("");
  const [discount, setDiscount] = useState(0);
  const [createAccount, setCreateAccount] = useState(true);
  const [accountPassword, setAccountPassword] = useState("");
  const [processing, setProcessing] = useState(false);

  // Structured shipping address fields for live FedEx rate quotes
  const [streetAddress, setStreetAddress] = useState("");
  const [city, setCity] = useState("");
  const [stateCode, setStateCode] = useState("");
  const [postalCode, setPostalCode] = useState("");
  const [country, setCountry] = useState("US");
  const [residential, setResidential] = useState(false);

  // Live FedEx shipping quote state
  const [shippingQuote, setShippingQuote] = useState<ShippingRatesResponse | null>(null);
  const [selectedRateCode, setSelectedRateCode] = useState<string>("");
  const lastFetchedKeyRef = useRef<string>("");

  const [createOrder, { isLoading: creatingOrder }] = useCreateOrderMutation();
  const [createPaymentIntent] = useCreatePaymentIntentMutation();
  const [validateCoupon] = useValidateCouponMutation();
  const [fetchShippingRates, { isLoading: loadingRates }] = useGetShippingRatesMutation();

  const loading = processing || creatingOrder;
  const selectedRate: ShippingRateOption | undefined =
    shippingQuote?.rates.find((r) => r.code === selectedRateCode) ?? shippingQuote?.rates[0];
  const effectiveShipping = selectedRate ? selectedRate.amount : shipping;
  // Taxed after the discount, as the server does.
  const orderTax = Math.max(0, subtotal - discount) * settings.taxRate;
  const totalSig = `${lines.map((l) => `${l.product.id}:${l.qty}`).join(",")}|${selectedRate?.code}|${effectiveShipping}|${discount}|${subtotal}`;
  // The server's total, when it differed from ours for this same cart; the buyer sees it before paying.
  const [serverTotal, setServerTotal] = useState<{ sig: string; amount: number } | null>(null);
  const finalTotal =
    serverTotal?.sig === totalSig ? serverTotal.amount : Math.max(0, subtotal + effectiveShipping + orderTax - discount);
  // A payment that went through while its order did not (lost connection): the next try uses it instead of charging again.
  const paidIntentRef = useRef<string | undefined>(undefined);

  const calculateShipping = useCallback(
    async (force = false) => {
      if (lines.length === 0) return;
      const cleanZip = postalCode.trim();
      const cartSig = lines.map((l) => `${l.product.id}:${l.qty}`).join(",");
      const key = `${cartSig}|${cleanZip}|${stateCode.trim()}|${country}|${residential}`;
      if (!force && key === lastFetchedKeyRef.current) return;
      lastFetchedKeyRef.current = key;

      try {
        const res = await fetchShippingRates({
          items: lines.map(({ product, qty }) => ({ productId: product.id, qty })),
          shippingAddress: {
            streetAddress: streetAddress.trim() || undefined,
            city: city.trim() || undefined,
            state: stateCode.trim() || undefined,
            postalCode: cleanZip || undefined,
            country,
            residential,
          },
        }).unwrap();

        setShippingQuote(res);
        if (res.rates.length > 0) {
          setSelectedRateCode((prev) => {
            const kept = res.rates.find((r) => r.code === prev);
            return (kept ?? res.rates[0]).code;
          });
        }
      } catch (err) {
        console.warn("Shipping rate quote unavailable, keeping policy rate:", err);
      }
    },
    [city, country, fetchShippingRates, lines, postalCode, residential, stateCode, streetAddress],
  );

  // Auto-calculate shipping rates when ZIP / country / cart changes
  useEffect(() => {
    if (lines.length === 0) return;
    if (postalCode.trim().length > 0 && postalCode.trim().length < 3) return;
    const timer = setTimeout(() => {
      void calculateShipping(false);
    }, 450);
    return () => clearTimeout(timer);
  }, [calculateShipping, lines.length, postalCode]);

  async function applyCoupon() {
    const code = coupon.trim().toUpperCase();
    if (!code) return;
    try {
      const result = await validateCoupon({ code, subtotal }).unwrap();
      if (result.valid && result.discount != null) {
        setDiscount(result.discount);
        toast(
          result.discount > 0
            ? `Coupon applied! Saved ${formatMoney(result.discount)}`
            : "Coupon applied",
          "success",
        );
      } else {
        setDiscount(0);
        toast(result.error ?? "Invalid coupon code", "error");
      }
    } catch {
      setDiscount(0);
      toast("Could not validate coupon. Is the API running?", "error");
    }
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const fd = new FormData(event.currentTarget);

    const email = String(fd.get("email") ?? "").trim();
    const firstName = String(fd.get("firstName") ?? "").trim();
    const lastName = String(fd.get("lastName") ?? "").trim();
    const phone = String(fd.get("phone") ?? "").trim();
    const company = String(fd.get("company") ?? "").trim();
    const cleanStreet = streetAddress.trim();
    const cleanCity = city.trim();
    const cleanState = stateCode.trim();
    const cleanPostal = postalCode.trim();

    if (!email || !firstName || !cleanStreet || !cleanCity || !cleanPostal || !phone) {
      toast("Please complete all required shipping & contact fields.", "error");
      return;
    }

    const formattedAddress = [
      cleanStreet,
      [cleanCity, cleanState, cleanPostal].filter(Boolean).join(", "),
      country,
    ]
      .filter(Boolean)
      .join(", ");

    const address = {
      firstName,
      lastName,
      fullName: `${firstName} ${lastName}`.trim(),
      email,
      phone,
      company,
      address: formattedAddress,
      streetAddress: cleanStreet,
      city: cleanCity,
      state: cleanState,
      postalCode: cleanPostal,
      country,
      residential,
    };

    setProcessing(true);

    try {
      let paymentIntentId = paidIntentRef.current;
      const orderItems = lines.map(({ product, qty }) => ({ productId: product.id, qty }));
      const couponCode = discount > 0 ? coupon.trim() : undefined;

      if (method === "stripe" && !paymentIntentId) {
        if (!stripe || !elements) {
          toast("Stripe is still initializing. Please try again in a moment.", "error");
          setProcessing(false);
          return;
        }

        const cardElement = elements.getElement(CardElement);
        if (!cardElement) {
          toast("Please enter your card details.", "error");
          setProcessing(false);
          return;
        }

        // 1. Create PaymentIntent on server
        const intentRes = await createPaymentIntent({
          amount: finalTotal,
          currency: "usd",
          items: orderItems,
          couponCode,
          shippingMethodCode: selectedRate?.code,
          shippingAddress: address,
          metadata: {
            email,
            customerName: `${firstName} ${lastName}`.trim(),
            shippingMethod: selectedRate?.code || "STANDARD_GROUND",
          },
        }).unwrap();

        if (!intentRes.clientSecret) {
          throw new Error("Unable to initialize secure payment intent.");
        }

        // The card is charged the server's total: never one the buyer has not seen.
        const amount = intentRes.amount ?? finalTotal;
        if (Math.abs(amount - finalTotal) >= 0.01) {
          setServerTotal({ sig: totalSig, amount });
          toast(`Your order total is now ${formatMoney(amount)}. Please review it and press Pay again. Your card has not been charged.`, "error");
          return;
        }

        // 2. Confirm card payment directly with Stripe
        const confirmResult = await stripe.confirmCardPayment(intentRes.clientSecret, {
          payment_method: {
            card: cardElement,
            billing_details: {
              name: `${firstName} ${lastName}`.trim(),
              email,
              phone: phone || undefined,
              address: {
                line1: cleanStreet,
                city: cleanCity,
                state: cleanState || undefined,
                postal_code: cleanPostal,
                country,
              },
            },
          },
        });

        if (confirmResult.error) {
          toast(confirmResult.error.message || "Payment confirmation failed.", "error");
          setProcessing(false);
          return;
        }

        if (confirmResult.paymentIntent?.status !== "succeeded") {
          toast("Payment was not completed. Please try again.", "error");
          setProcessing(false);
          return;
        }

        paymentIntentId = confirmResult.paymentIntent.id;
        paidIntentRef.current = paymentIntentId;
      }

      // 3. Create verified order in API
      const order = await createOrder({
        email,
        paymentMethod: paymentIntentId ? "card" : "wire",
        paymentIntentId,
        shippingMethodCode: selectedRate?.code,
        billingAddress: address,
        shippingAddress: address,
        customerId,
        createAccount: loggedInCustomer ? undefined : createAccount,
        password: accountPassword.trim() || undefined,
        couponCode,
        items: orderItems,
      }).unwrap();
      paidIntentRef.current = undefined;

      setBookedOrder(order);
      setOrderNumber(order.orderNumber);
      clear();

      toast(
        !paymentIntentId
          ? "Order placed! Pro-forma wire invoice generated."
          : order.paymentStatus === "paid"
            ? "Payment successful! Order confirmed."
            : "Order placed! We are confirming your payment.",
        "success",
      );
    } catch (e: unknown) {
      console.error("Checkout error:", e);
      const message =
        e && typeof e === "object" && "data" in e
          ? String((e as { data?: { error?: string } }).data?.error ?? "Checkout failed")
          : e instanceof Error
            ? e.message
            : "Checkout failed. Please verify your details.";
      if (/refunded/i.test(message)) paidIntentRef.current = undefined;
      toast(
        paidIntentRef.current
          ? "Your payment went through, but we could not finish your order. Please press the button again: your card will not be charged twice."
          : message,
        "error",
      );
    } finally {
      setProcessing(false);
    }
  }

  if (lines.length === 0 && !orderNumber && !bookedOrder) {
    return (
      <>
      <PageBanner compact title="Checkout" crumbs={[{ label: "Home", href: "/" }, { label: "Cart", href: "/cart" }, { label: "Checkout" }]} />
      <div className="container-se py-12">
        <div>
          <StateBox
            icon={<CreditCard size={26} />}
            title="Your cart is empty"
            body="Add enterprise hardware to your cart before checking out."
            cta={{ label: "Shop Hardware", href: "/shop" }}
          />
        </div>
      </div>
      </>
    );
  }

  if (orderNumber || bookedOrder) {
    const displayTotal = bookedOrder ? bookedOrder.total : finalTotal;
    const displayMethod = bookedOrder ? bookedOrder.paymentMethod : method;
    const displayStatus = bookedOrder ? bookedOrder.paymentStatus : (displayMethod === "wire" ? "pending" : "paid");
    const confirmedShippingMethod = bookedOrder?.shippingMethodName || selectedRate?.serviceName;

    return (
      <div className="container-se py-16">
        <motion.div
          className="mx-auto max-w-lg rounded-3xl border border-line bg-white p-8 sm:p-10 text-center shadow-card"
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, ease: [0.22, 0.61, 0.36, 1] }}
        >
          <div className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-green-50 text-green-600">
            <CheckCircle2 size={32} />
          </div>
          <h1 className="mt-5 font-display text-2xl font-bold text-navy">Order Confirmed!</h1>
          <p className="mt-2 text-sm text-muted">
            Order <strong className="text-navy">{orderNumber || bookedOrder?.orderNumber}</strong> has been successfully booked. A confirmation
            email with invoice and tracking details has been sent.
          </p>

          <div className="mt-6 space-y-2.5 rounded-2xl bg-page/60 p-5 text-left text-sm">
            <div className="flex justify-between">
              <span className="text-muted">Total amount</span>
              <span className="font-semibold text-navy">{formatMoney(displayTotal)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted">Payment method</span>
              <span className="font-semibold uppercase text-navy">
                {displayMethod === "wire" ? "Bank Wire / ACH" : "Credit / Debit Card (Stripe)"}
              </span>
            </div>
            {confirmedShippingMethod ? (
              <div className="flex justify-between">
                <span className="text-muted">Shipping method</span>
                <span className="font-semibold text-navy">{confirmedShippingMethod}</span>
              </div>
            ) : null}
            <div className="flex justify-between">
              <span className="text-muted">Payment status</span>
              <span className={`font-semibold capitalize ${displayStatus === "paid" ? "text-green-700" : "text-amber-700"}`}>
                {displayStatus}
              </span>
            </div>

            {displayMethod === "wire" && (
              <div className="mt-4 rounded-xl bg-blue-50/80 border border-blue-200 p-4 text-xs text-blue-900 space-y-1.5">
                <p className="font-bold flex items-center gap-1.5 text-blue-950">
                  <Landmark size={15} className="text-[#0066ff]" /> Wire & ACH Transfer Coordinates
                </p>
                <p className="text-blue-800 leading-relaxed">
                  Beneficiary: <strong>Power Line Devices</strong><br />
                  Memo / Reference: <strong>{orderNumber || bookedOrder?.orderNumber}</strong><br />
                  Our finance team has emailed the full bank wire package. Your hardware will be reserved upon receipt.
                </p>
              </div>
            )}
          </div>

          <div className="mt-6 flex flex-col gap-2.5">
            <Link href="/account" className="btn btn-outline w-full">
              View Your Orders
            </Link>
            <button
              type="button"
              className="btn btn-primary w-full"
              onClick={() => router.push("/shop")}
            >
              Continue Shopping <ArrowRight size={16} />
            </button>
          </div>

          <p className="mt-5 text-xs text-muted">
            Questions regarding this order? Direct line:{" "}
            <a href="tel:+13217885899" className="font-semibold text-navy hover:text-[#0066ff]">
              (321) 788-5899
            </a>{" "}
            or email{" "}
            <a href="mailto:info@powerlinedevices.com" className="font-semibold text-navy hover:text-[#0066ff]">
              info@powerlinedevices.com
            </a>
          </p>
        </motion.div>
      </div>
    );
  }

  return (
    <>
    <PageBanner
      compact
      title="Secure checkout"
      crumbs={[{ label: "Home", href: "/" }, { label: "Cart", href: "/cart" }, { label: "Checkout" }]}
      aside={<CheckoutSteps current={2} />}
    />
    <div className="container-se py-10">
      <form onSubmit={onSubmit} className="grid gap-8 lg:grid-cols-[1fr_380px]">
        <div className="space-y-6">
          {/* Shipping Address */}
          <section className="rounded-2xl border border-line bg-white p-6">
            <h2 className="flex items-center gap-2 font-display text-lg font-semibold text-navy">
              <span className="grid h-7 w-7 place-items-center rounded-full bg-[#0066ff] text-xs font-bold text-white">
                1
              </span>
              Shipping & Customer Information
            </h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <TextField label="First name" name="firstName" required placeholder="Jane" defaultValue={loggedInCustomer?.fullName?.split(" ")[0] || ""} />
              <TextField label="Last name" name="lastName" placeholder="Doe" defaultValue={loggedInCustomer?.fullName?.split(" ").slice(1).join(" ") || ""} />
              <TextField label="Company (Optional)" name="company" placeholder="Acme Enterprise Inc." defaultValue={loggedInCustomer?.company || ""} />
              <TextField label="Phone" name="phone" required placeholder="(321) 555-0199" defaultValue={loggedInCustomer?.phone || ""} />
              <TextField label="Email address" name="email" type="email" required placeholder="jane@enterprise.com" className="sm:col-span-2" defaultValue={loggedInCustomer?.email || ""} />
              <TextField
                label="Street Address"
                name="streetAddress"
                required
                placeholder="123 Technology Park Blvd, Suite 400"
                className="sm:col-span-2"
                value={streetAddress}
                onChange={(e) => setStreetAddress(e.target.value)}
              />
              <TextField
                label="City"
                name="city"
                required
                placeholder="Orlando"
                value={city}
                onChange={(e) => setCity(e.target.value)}
              />
              <TextField
                label="State / Province"
                name="state"
                required={country === "US" || country === "CA"}
                placeholder="FL"
                value={stateCode}
                onChange={(e) => setStateCode(e.target.value)}
              />
              <TextField
                label="ZIP / Postal Code"
                name="postalCode"
                required
                placeholder="32804"
                hint="Required to calculate live FedEx shipping rates."
                value={postalCode}
                onChange={(e) => setPostalCode(e.target.value)}
              />
              <SelectField
                label="Country"
                name="country"
                value={country}
                onChange={(e) => setCountry(e.target.value)}
              >
                {SHIPPING_COUNTRIES.map((c) => (
                  <option key={c.code} value={c.code}>
                    {c.label}
                  </option>
                ))}
              </SelectField>
              <label className="sm:col-span-2 flex items-center gap-2 text-xs font-medium text-navy cursor-pointer pt-1">
                <input
                  type="checkbox"
                  checked={residential}
                  onChange={(e) => setResidential(e.target.checked)}
                  className="accent-brand rounded"
                />
                <span>This is a residential delivery address (FedEx Home Delivery)</span>
              </label>
            </div>

            {/* Account Creation Options */}
            <div className="mt-5 border-t border-line/60 pt-4">
              {loggedInCustomer ? (
                <div className="flex items-center gap-2 text-xs text-brand font-medium">
                  <ShieldCheck size={16} /> Signed in as <strong>{loggedInCustomer.email}</strong>. Order will be automatically linked to your account.
                </div>
              ) : (
                <div className="space-y-3">
                  <label className="flex items-center gap-2 text-xs font-medium text-navy cursor-pointer">
                    <input
                      type="checkbox"
                      checked={createAccount}
                      onChange={(e) => setCreateAccount(e.target.checked)}
                      className="accent-brand rounded"
                    />
                    <span>Create a customer account with this email for tracking & invoice history</span>
                  </label>

                  {createAccount && (
                    <div className="pt-1">
                      <label className="block text-xs font-medium text-navy/70 mb-1">
                        Account Password <span className="text-muted font-normal">(Optional — leave blank to auto-generate)</span>
                      </label>
                      <input
                        type="password"
                        value={accountPassword}
                        onChange={(e) => setAccountPassword(e.target.value)}
                        placeholder="••••••••"
                        className="w-full rounded-xl border border-line bg-white px-3.5 py-2 text-xs outline-none focus:border-brand focus:ring-2 focus:ring-brand/20"
                      />
                    </div>
                  )}
                </div>
              )}
            </div>
          </section>

          {/* 2. Shipping Method */}
          <section className="rounded-2xl border border-line bg-white p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="flex items-center gap-2 font-display text-lg font-semibold text-navy">
                <span className="grid h-7 w-7 place-items-center rounded-full bg-[#0066ff] text-xs font-bold text-white">
                  2
                </span>
                Shipping Method
              </h2>
              <div className="flex items-center gap-2">
                {shippingQuote?.liveRates ? (
                  <span className="rounded-full bg-green-50 border border-green-200 px-2.5 py-0.5 text-[11px] font-semibold text-green-700">
                    FedEx Live Rates · {shippingQuote.totalWeightLbs} lbs
                  </span>
                ) : shippingQuote ? (
                  <span className="rounded-full bg-page px-2.5 py-0.5 text-[11px] font-medium text-muted">
                    Est. Weight: {shippingQuote.totalWeightLbs} lbs
                  </span>
                ) : null}
                <button
                  type="button"
                  onClick={() => void calculateShipping(true)}
                  disabled={loadingRates}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-line px-3 py-1.5 text-xs font-semibold text-navy hover:bg-page transition disabled:opacity-50 cursor-pointer"
                >
                  <RefreshCw size={12} className={loadingRates ? "animate-spin" : ""} />
                  {loadingRates ? "Calculating..." : "Refresh Rates"}
                </button>
              </div>
            </div>

            {shippingQuote?.message ? (
              <p className="mt-3 text-xs text-muted">{shippingQuote.message}</p>
            ) : null}

            <div className="mt-4 space-y-2.5" role="radiogroup" aria-label="Shipping method">
              {loadingRates && !shippingQuote ? (
                <div className="rounded-2xl border border-line p-4 text-xs text-muted flex items-center gap-2">
                  <RefreshCw size={14} className="animate-spin text-brand" />
                  Fetching shipping rates for your order...
                </div>
              ) : (shippingQuote?.rates ?? []).length > 0 ? (
                shippingQuote!.rates.map((rate) => {
                  const isSelected = (selectedRate?.code ?? "") === rate.code;
                  return (
                    <label
                      key={rate.code}
                      className={`flex items-center justify-between gap-3 rounded-2xl border-2 p-4 transition cursor-pointer ${
                        isSelected
                          ? "border-brand bg-brand-soft/40 shadow-sm"
                          : "border-line bg-page/40 hover:border-line/80"
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <input
                          type="radio"
                          name="shippingMethod"
                          value={rate.code}
                          checked={isSelected}
                          onChange={() => setSelectedRateCode(rate.code)}
                          className="h-4 w-4 shrink-0 accent-brand"
                        />
                        <span
                          className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl ${
                            isSelected ? "bg-[#0066ff] text-white" : "bg-white text-muted border border-line"
                          }`}
                        >
                          <Truck size={18} />
                        </span>
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="text-sm font-semibold text-navy">{rate.serviceName}</span>
                            <span className="rounded-md bg-white border border-line px-1.5 py-0.5 text-[10px] font-semibold uppercase text-muted">
                              {rate.carrier}
                            </span>
                          </div>
                          {rate.estimatedDelivery || rate.transitDays ? (
                            <p className="text-xs text-muted mt-0.5">
                              {rate.transitDays ? `${rate.transitDays}` : ""}
                              {rate.transitDays && rate.estimatedDelivery ? " · " : ""}
                              {rate.estimatedDelivery ? `Est. delivery: ${rate.estimatedDelivery}` : ""}
                            </p>
                          ) : null}
                        </div>
                      </div>
                      <div className="text-right shrink-0">
                        {rate.isFree ? (
                          <div className="flex flex-col items-end">
                            <span className="text-sm font-bold text-green-700">FREE</span>
                            {rate.originalAmount != null && rate.originalAmount > 0 ? (
                              <span className="text-[11px] line-through text-muted">
                                {formatMoney(rate.originalAmount)}
                              </span>
                            ) : null}
                          </div>
                        ) : (
                          <span className="text-sm font-bold text-navy">{formatMoney(rate.amount)}</span>
                        )}
                      </div>
                    </label>
                  );
                })
              ) : (
                <div className="flex items-center justify-between rounded-2xl border-2 border-brand bg-brand-soft/40 p-4">
                  <div className="flex items-center gap-3">
                    <span className="grid h-9 w-9 place-items-center rounded-xl bg-[#0066ff] text-white">
                      <Truck size={18} />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-navy">
                        {shipping === 0 ? "Free Ground Shipping" : "Standard Ground Shipping"}
                      </p>
                      <p className="text-xs text-muted">
                        Enter your ZIP / postal code above for live FedEx options.
                      </p>
                    </div>
                  </div>
                  <span className="text-sm font-bold text-navy">
                    {shipping === 0 ? "FREE" : formatMoney(shipping)}
                  </span>
                </div>
              )}
            </div>
          </section>

          {/* Payment Method */}
          <section className="rounded-2xl border border-line bg-white p-6">
            <h2 className="flex items-center gap-2 font-display text-lg font-semibold text-navy">
              <span className="grid h-7 w-7 place-items-center rounded-full bg-[#0066ff] text-xs font-bold text-white">
                3
              </span>
              Payment Method
            </h2>

            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {paymentOptions.map(({ id, label, icon: Icon, badge, desc }) => (
                <label
                  key={id}
                  className={`relative flex cursor-pointer flex-col justify-between rounded-2xl border-2 p-4 text-sm transition ${
                    method === id
                      ? "border-brand bg-brand-soft/40 shadow-sm"
                      : "border-line bg-page/40 hover:border-line/80"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 font-semibold text-navy">
                        <input
                          type="radio"
                          name="payMethod"
                          value={id}
                          checked={method === id}
                          onChange={() => setMethod(id)}
                          className="accent-brand"
                        />
                        <Icon size={18} className="text-brand" />
                        {label}
                      </div>
                      {badge && (
                        <span className="rounded-full bg-brand/10 px-2 py-0.5 text-[10px] font-bold text-brand">
                          {badge}
                        </span>
                      )}
                    </div>
                    <p className="mt-1.5 pl-6 text-xs text-muted leading-relaxed">{desc}</p>
                  </div>
                </label>
              ))}
            </div>

            {/* Payment sub-forms */}
            <div className="mt-5">
              {method === "stripe" && (
                <div className="grid gap-3.5 rounded-2xl border border-line bg-page/40 p-5">
                  <div className="flex items-center justify-between border-b border-line/60 pb-3">
                    <span className="text-xs font-semibold text-navy">Stripe Secure Card Processing</span>
                    <span className="flex items-center gap-1 text-[11px] font-medium text-brand">
                      <Lock size={12} /> 256-Bit SSL Encryption
                    </span>
                  </div>

                  <div className="rounded-xl border border-line bg-[#ffffff] p-3.5">
                    <CardElement
                      options={{
                        style: {
                          base: {
                            fontSize: "14px",
                            color: "#0f172a",
                            fontFamily: "inherit",
                            "::placeholder": {
                              color: "#94a3b8",
                            },
                          },
                          invalid: {
                            color: "#ef4444",
                          },
                        },
                      }}
                    />
                  </div>

                  <p className="flex items-center gap-1.5 text-xs text-muted">
                    <ShieldCheck size={14} className="text-green-600" /> Card details are verified and tokenized directly with Stripe. No card numbers touch our database.
                  </p>
                </div>
              )}

              {method === "wire" && (
                <div className="rounded-2xl border border-blue-200 bg-blue-50/60 p-5 text-blue-900">
                  <div className="flex items-center gap-2 font-semibold text-sm">
                    <Landmark size={18} className="text-[#0066ff]" /> Bank Wire & ACH Transfer (B2B Accounts)
                  </div>
                  <p className="mt-2 text-xs text-blue-800 leading-relaxed">
                    Complete your purchase via direct corporate bank wire or ACH debit. Upon placing the order, an official pro-forma invoice with complete bank wiring coordinates will be generated and emailed to your accounting department.
                  </p>
                </div>
              )}
            </div>
          </section>
        </div>

        {/* Order Summary Aside */}
        <aside className="h-fit space-y-4 lg:sticky lg:top-48 rounded-2xl border border-line bg-white p-6">
          <h2 className="font-display text-lg font-semibold text-navy">Order Summary</h2>
          <FreeShippingBar compact />
          <ul className="max-h-56 space-y-2 overflow-auto pr-1 text-sm">
            {lines.map(({ product, qty }) => (
              <li key={product.id} className="flex justify-between gap-3">
                <span className="line-clamp-1">
                  {product.sku} × {qty}
                </span>
                <span className="font-medium">{formatMoney(product.price * qty)}</span>
              </li>
            ))}
          </ul>

          {/* Promo code */}
          <div className="rounded-2xl border border-dashed border-line bg-page/40 p-4">
            <label className="flex items-center gap-1.5 text-sm font-medium text-navy">
              <Tag size={14} className="text-brand" /> Promo Code
            </label>
            <div className="mt-2 flex gap-2">
              <input
                value={coupon}
                onChange={(e) => setCoupon(e.target.value.toUpperCase())}
                placeholder="e.g. ENTERPRISE10"
                className="w-full rounded-xl border border-line bg-white px-3 py-2 text-sm uppercase outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/20"
              />
              <button
                type="button"
                onClick={applyCoupon}
                disabled={!coupon.trim()}
                className="shrink-0 rounded-xl border border-brand px-4 py-2 text-sm font-semibold text-brand transition hover:bg-brand hover:text-white disabled:opacity-40"
              >
                Apply
              </button>
            </div>
            {discount > 0 ? (
              <p className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-green-600">
                <Sparkles size={12} /> {formatMoney(discount)} off applied
              </p>
            ) : null}
          </div>

          <div className="space-y-2.5 border-t border-line pt-4 text-sm">
            <div className="flex justify-between">
              <span className="text-muted">Subtotal</span>
              <span>{formatMoney(subtotal)}</span>
            </div>
            <div className="flex justify-between gap-2">
              <span className="text-muted">
                Shipping{selectedRate ? ` (${selectedRate.serviceName})` : ""}
              </span>
              <span className="shrink-0">{effectiveShipping === 0 ? "Free" : formatMoney(effectiveShipping)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted">Estimated Tax</span>
              <span>{formatMoney(orderTax)}</span>
            </div>
            {discount > 0 ? (
              <div className="flex justify-between text-green-600">
                <span>Discount</span>
                <span>−{formatMoney(discount)}</span>
              </div>
            ) : null}
            <div className="flex justify-between border-t border-line pt-3 text-base font-bold text-navy">
              <span>Total</span>
              <span className="text-brand">{formatMoney(finalTotal)}</span>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="btn btn-primary group w-full disabled:opacity-60"
          >
            {loading ? (
              "Processing Order..."
            ) : (
              <>
                {method === "wire" ? "Place B2B Wire Order" : "Pay Now"} · {formatMoney(finalTotal)}
                <ArrowRight
                  size={16}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </>
            )}
          </button>
          <p className="flex items-center justify-center gap-1.5 text-xs text-muted">
            <Lock size={12} /> 256-Bit SSL Encrypted Enterprise Checkout
          </p>
          <Link href="/cart" className="block text-center text-xs text-muted underline hover:text-brand">
            Back to shopping cart
          </Link>
        </aside>
      </form>
    </div>
    </>
  );
}

export default function CheckoutPage() {
  return (
    <Elements stripe={stripePromise}>
      <CheckoutForm />
    </Elements>
  );
}
