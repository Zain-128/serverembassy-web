"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { FormEvent, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  ChevronDown,
  Cpu,
  Facebook,
  HardDrive,
  Heart,
  Instagram,
  Layers,
  Mail,
  MapPin,
  Menu,
  Minus,
  Moon,
  Network,
  Phone,
  Plus,
  Search,
  Server,
  ShieldCheck,
  ShoppingBag,
  ShoppingCart,
  Sun,
  Trash2,
  User,
  Wrench,
  X,
  Zap,
} from "lucide-react";
import Logo from "@/components/Logo";
import { STORE_CONTACT } from "@/lib/constants/contact";
import { useStoreSettings } from "@/context/StoreContext";
import { useGetCategoryTreeQuery } from "@/store/storeApi";
import { useCart } from "@/lib/cart";
import { useWishlist } from "@/lib/wishlist";
import { useTheme } from "@/context/ThemeContext";
import { useAppSelector } from "@/store";
import { useShopTools } from "@/context/ShopToolsContext";
import { formatMoney } from "@/lib/format";

const noSubscribe = () => () => {};

const serviceTabs = [
  { label: "HARDWARE", href: "/shop" },
  { label: "CONFIGURATOR", href: "/configurator" },
  { label: "B2B", href: "/b2b-procurement" },
  { label: "COLOCATION", href: "/contact?subject=Colocation+Services" },
  { label: "FINANCING", href: "/contact?subject=Equipment+Financing" },
  { label: "BUY BACK", href: "/contact?subject=Asset+Buyback" },
  { label: "MAINTENANCE", href: "/contact?subject=Hardware+Maintenance" },
  { label: "ITAD", href: "/contact?subject=ITAD+Services" },
  { label: "BLOG", href: "/blog" },
];

type NavSubItem = {
  name: string;
  href: string;
  desc?: string;
  icon?: typeof Server;
};

type NavItem = {
  label: string;
  href: string;
  hasDropdown: boolean;
  catSlug: string;
  subItems?: NavSubItem[];
};

const mainNavItems: NavItem[] = [
  {
    label: "Servers",
    href: "/shop?q=servers",
    hasDropdown: true,
    catSlug: "servers",
    subItems: [
      { name: "Dell PowerEdge Servers", href: "/shop?q=poweredge", desc: "R640, R740, R750 1U/2U rack units", icon: Server },
      { name: "HPE ProLiant Systems", href: "/shop?q=proliant", desc: "DL360, DL380 enterprise gen10 servers", icon: Server },
      { name: "1U & 2U Rackmount Servers", href: "/shop?q=rack+server", desc: "High-density compute & barebones", icon: Server },
      { name: "Tower & Blade Chassis", href: "/shop?q=chassis", desc: "Modular server enclosures & chassis", icon: Layers },
    ],
  },
  {
    label: "Storage",
    href: "/shop?q=storage",
    hasDropdown: true,
    catSlug: "storage-devices",
    subItems: [
      { name: "Enterprise Hard Drives", href: "/shop?category=storage-devices", desc: "SAS & SATA 10K/15K RPM mission-critical", icon: HardDrive },
      { name: "Solid State Drives (NVMe / SSD)", href: "/shop?category=solid-state-drives", desc: "PCIe U.2, U.3 & M.2 enterprise flash", icon: HardDrive },
      { name: "Drive Caddies & Hot-Swap Sleds", href: "/shop?q=caddy", desc: "2.5\" SFF & 3.5\" LFF carrier trays", icon: Layers },
      { name: "RAID & SAS/SATA Controllers", href: "/shop?q=controller", desc: "MegaRAID, PERC & Smart Array cards", icon: Cpu },
      { name: "Storage Enclosures & Arrays", href: "/shop?q=storage+array", desc: "SAN/NAS expansion shelves & JBODs", icon: HardDrive },
    ],
  },
  {
    label: "Networking",
    href: "/shop?q=networking",
    hasDropdown: true,
    catSlug: "network-switches",
    subItems: [
      { name: "Cisco Catalyst & Nexus Switches", href: "/shop?category=network-switches&q=cisco", desc: "Layer 2/3 enterprise core & access", icon: Network },
      { name: "Arista High-Performance Switches", href: "/shop?q=arista", desc: "10G / 25G / 40G / 100G ultra-low latency", icon: Network },
      { name: "Enterprise Core WAN Routers", href: "/shop?category=routers", desc: "Cisco ISR, ASR & Juniper MX routers", icon: Network },
      { name: "Optical Transceivers & DACs", href: "/shop?category=transceiver", desc: "SFP+, SFP28, QSFP28 & twinax cables", icon: Zap },
      { name: "Firewalls & Security Appliances", href: "/shop?category=firewalls", desc: "Next-gen enterprise threat prevention", icon: ShieldCheck },
    ],
  },
  {
    label: "Components",
    href: "/shop?q=components",
    hasDropdown: true,
    catSlug: "components",
    subItems: [
      { name: "Server Memory (RAM)", href: "/shop?category=server-memory", desc: "DDR4 & DDR5 ECC Registered RDIMMs", icon: Cpu },
      { name: "Intel Xeon & AMD EPYC Processors", href: "/shop?category=processors", desc: "Scalable high-core server processors", icon: Cpu },
      { name: "Hot-Swap Power Supplies", href: "/shop?category=power-supplies", desc: "Titanium & Platinum redundant PSUs", icon: Zap },
      { name: "Server Motherboards & Boards", href: "/shop?category=server-motherboards", desc: "Dual-socket enterprise mainboards", icon: Layers },
      { name: "Network Interface Cards (NICs)", href: "/shop?category=network-accessories&q=nic", desc: "10G / 25G / 40G PCIe dual & quad NICs", icon: Network },
    ],
  },
  {
    label: "Maintenance",
    href: "/contact",
    hasDropdown: true,
    catSlug: "maintenance",
    subItems: [
      { name: "Third-Party Hardware Support (TPM)", href: "/contact?subject=TPM+Support", desc: "Multi-vendor post-warranty hardware maintenance", icon: ShieldCheck },
      { name: "Custom Maintenance Quotes", href: "/contact?subject=Maintenance+Quote", desc: "Tailored enterprise SLAs & hardware spares", icon: Wrench },
      { name: "Data Center Asset Buyback", href: "/contact?subject=Buyback", desc: "Monetize decommissioned IT equipment", icon: Zap },
      { name: "30-Day Hardware Replacement Warranty", href: "/policies/returns", desc: "Certified hardware replacement & return coverage", icon: ShieldCheck },
    ],
  },
  { label: "Contact", href: "/contact", hasDropdown: false, catSlug: "" },
];

export default function Header() {
  const { settings } = useStoreSettings();
  const { data: tree = [] } = useGetCategoryTreeQuery();
  const {
    count,
    lines,
    subtotal,
    remainingForFreeShipping,
    freeShippingUnlocked,
    progress,
    remove,
    setQty,
  } = useCart();
  const { count: wishlistCount } = useWishlist();
  const { theme, toggleTheme } = useTheme();
  const token = useAppSelector((s) => s.auth.token);
  const router = useRouter();
  const pathname = usePathname();
  const [query, setQuery] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileSubmenuOpen, setMobileSubmenuOpen] = useState<string | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const { setSearchOpen: openSearchPalette } = useShopTools();
  const [openMega, setOpenMega] = useState<string | null>(null);
  const dropTimer = useRef<NodeJS.Timeout | null>(null);
  const [scrolled, setScrolled] = useState(false);

  const handleDropEnter = (label: string) => {
    if (dropTimer.current) clearTimeout(dropTimer.current);
    setOpenMega(label);
  };

  const handleDropLeave = () => {
    dropTimer.current = setTimeout(() => {
      setOpenMega(null);
    }, 180);
  };
  const activeTab =
    pathname.startsWith("/shop") || pathname.startsWith("/product") || pathname === "/"
      ? "HARDWARE"
      : pathname.startsWith("/blog")
        ? "BLOG"
        : pathname.startsWith("/contact")
          ? "COLOCATION"
          : "HARDWARE";
  // false during SSR and hydration, true afterwards (localStorage is browser-only).
  const mounted = useSyncExternalStore(noSubscribe, () => true, () => false);

  const hasLocalToken =
    typeof window !== "undefined" ? Boolean(localStorage.getItem("se-customer-token")) : false;
  const isLoggedIn = mounted && (Boolean(token) || hasLocalToken);
  const accountHref = isLoggedIn ? "/account" : "/login";

  const phone = settings.phone || STORE_CONTACT.phone;
  const phoneRaw = phone.replace(/[^\d+]/g, "") || STORE_CONTACT.phoneRaw;
  const email = settings.email || STORE_CONTACT.email;
  const address = settings.address || STORE_CONTACT.address;

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 8);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen || cartOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen, cartOpen]);

  function onSearch(event: FormEvent) {
    event.preventDefault();
    const next = query.trim();
    router.push(next ? `/shop?q=${encodeURIComponent(next)}` : "/shop");
    setMenuOpen(false);
    setSearchOpen(false);
  }

  const isLight = theme === "light";

  // Publish the header's height as --header-h so full-screen sections (the hero) can fit below it.
  const headerRef = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = headerRef.current;
    if (!el) return;
    const sync = () => document.documentElement.style.setProperty("--header-h", `${el.offsetHeight}px`);
    sync();
    const ro = new ResizeObserver(sync);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <>
      <header
        ref={headerRef}
        className={`sticky top-0 z-40 transition-all duration-300 ${
          isLight ? "bg-white" : "bg-[#000000]"
        } ${scrolled ? "shadow-md" : ""}`}
      >
        {/* Top Announcement Bar */}
        <div className="bg-[#000000] text-center text-[11px] sm:text-[12px] tracking-wide text-white">
          <div className="container-se flex items-center justify-between py-1.5 gap-2 px-3 sm:px-4">
            <div className="hidden md:flex items-center gap-3 w-28">
              <a
                href={STORE_CONTACT.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Power Line Devices on Facebook"
                title="Facebook"
                className="text-white/70 hover:text-white transition"
              >
                <Facebook size={13} />
              </a>
              <a
                href={STORE_CONTACT.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Power Line Devices on Instagram"
                title="Instagram"
                className="text-white/70 hover:text-white transition"
              >
                <Instagram size={13} />
              </a>
            </div>
            <div className="flex-1 text-center truncate text-[11px] sm:text-[12px] px-1">
              <span>Bulk order or hard-to-find part? </span>
              <Link
                href="/contact?subject=Fast+Quote+Request"
                className="font-bold text-white underline underline-offset-2 hover:opacity-90 inline-block ml-1"
              >
                Get a fast quote →
              </Link>
            </div>
            {/* Theme Switcher */}
            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
              <span className="text-[11px] font-semibold text-white/80 hidden md:inline select-none">
                {isLight ? "Light mode" : "Dark mode"}
              </span>
              <button
                type="button"
                role="switch"
                aria-checked={!isLight}
                onClick={toggleTheme}
                title={`Click to switch to ${isLight ? "Dark" : "Light"} mode`}
                className={`relative inline-flex h-5 w-11 shrink-0 cursor-pointer items-center rounded-full p-0.5 transition-colors duration-300 ease-in-out focus:outline-none ring-1 ${
                  isLight ? "bg-emerald-500 ring-emerald-400/60" : "bg-[#0066ff] ring-blue-400/60"
                }`}
              >
                <span className="absolute left-1 text-white select-none pointer-events-none flex items-center justify-center">
                  <Sun size={10} className={`transition-opacity duration-200 ${isLight ? "opacity-100" : "opacity-30"}`} />
                </span>
                <span className="absolute right-1 text-white select-none pointer-events-none flex items-center justify-center">
                  <Moon size={10} className={`transition-opacity duration-200 ${!isLight ? "opacity-100" : "opacity-30"}`} />
                </span>

                <span
                  className={`pointer-events-none z-10 flex h-4 w-4 transform items-center justify-center rounded-full bg-white shadow transition-transform duration-300 ease-in-out ${
                    isLight ? "translate-x-0" : "translate-x-6"
                  }`}
                >
                  {isLight ? (
                    <Sun size={9} className="text-emerald-600 fill-emerald-600" />
                  ) : (
                    <Moon size={9} className="text-[#0066ff] fill-[#0066ff]" />
                  )}
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Service Tabs Bar (Desktop Only - Clean, Spacious & Elegant) */}
        <div className="hidden lg:block bg-[#0066ff] text-white select-none">
          <div className="container-se flex items-center justify-between gap-4 px-3 sm:px-4">
            <nav className="flex items-center justify-start shrink-0 overflow-hidden" aria-label="Services">
              {serviceTabs.map((tab) => {
                const active = activeTab === tab.label;
                return (
                  <Link
                    key={tab.label}
                    href={tab.href}
                    className={`flex items-center px-3 xl:px-4.5 py-2.5 text-[11px] uppercase tracking-[0.08em] xl:tracking-[0.1em] transition whitespace-nowrap ${
                      active
                        ? !isLight
                          ? "!bg-[#000000] !text-white font-extrabold shadow-sm"
                          : "!bg-white !text-[#0b1220] font-extrabold shadow-sm"
                        : "font-bold text-white/90 hover:text-white hover:bg-white/10"
                    }`}
                  >
                    {tab.label}
                  </Link>
                );
              })}
            </nav>

            <div className="flex items-center gap-3.5 xl:gap-5 text-[11px] font-medium shrink-0">
              <a
                href={`tel:${phoneRaw}`}
                className="text-white/95 hover:text-white hover:underline flex items-center gap-1.5 whitespace-nowrap transition"
                title={`Call ${phone}`}
              >
                <Phone size={11} className="text-white/80 shrink-0" />
                <span>{phone}</span>
              </a>
              <a
                href={`mailto:${email}`}
                className="text-white/95 hover:text-white hover:underline flex items-center gap-1.5 whitespace-nowrap transition"
                title={`Email ${email}`}
              >
                <Mail size={11} className="text-white/80 shrink-0" />
                <span>{email}</span>
              </a>
              <span
                className="hidden xl:flex items-center gap-1.5 text-white/90 whitespace-nowrap"
                title={address}
              >
                <MapPin size={11} className="text-white/80 shrink-0" />
                <span>Orlando, FL</span>
              </span>
            </div>
          </div>
        </div>

        {/* Main Navigation Bar */}
        <div
          className={`transition-colors duration-300 ${
            !isLight
              ? "border-b border-white/10 bg-[#000000] text-white"
              : "border-b border-gray-100 bg-white text-[#0b1220]"
          }`}
        >
          <div className="container-se flex items-center justify-between gap-2 lg:gap-3 xl:gap-6 py-2.5 sm:py-3.5 px-3 sm:px-4">
            <Link href="/" aria-label="Powerline Devices home" className="shrink-0">
              <Logo light={!isLight} />
            </Link>

            <nav className="hidden items-center gap-3 xl:gap-7 2xl:gap-8 lg:flex shrink-0" aria-label="Primary">
              {mainNavItems.map((item) => {
                const categoryMatch = tree.find(
                  (t) =>
                    t.slug.toLowerCase() === item.catSlug ||
                    t.name.toLowerCase() === item.label.toLowerCase(),
                );
                const dynamicChildren = categoryMatch?.children ?? [];
                const subItems =
                  item.subItems && item.subItems.length > 0
                    ? item.subItems
                    : dynamicChildren.map((c) => ({
                        name: c.name,
                        href: `/shop/${c.slug}`,
                        desc: undefined,
                        icon: undefined,
                      }));
                const hasDropdown = item.hasDropdown && subItems.length > 0;
                const isOpen = openMega === item.label;

                return (
                  <div
                    key={item.label}
                    className="relative"
                    onMouseEnter={() => hasDropdown && handleDropEnter(item.label)}
                    onMouseLeave={() => hasDropdown && handleDropLeave()}
                  >
                    <Link
                      href={item.href}
                      className={`inline-flex items-center gap-1 xl:gap-1.5 py-2 text-[13px] xl:text-[14.5px] font-semibold transition ${
                        !isLight
                          ? isOpen ? "text-[#0066ff]" : "text-white/90 hover:text-[#0066ff]"
                          : isOpen ? "text-[#0066ff]" : "text-[#0b1220] hover:text-[#0066ff]"
                      }`}
                    >
                      {item.label}
                      {item.hasDropdown ? (
                        <ChevronDown
                          size={13}
                          className={`stroke-[2.5] transition-transform duration-200 ${
                            isOpen
                              ? "rotate-180 text-[#0066ff]"
                              : !isLight
                                ? "text-white/60"
                                : "text-[#0b1220]/60"
                          }`}
                        />
                      ) : null}
                    </Link>

                    {hasDropdown && (
                      <div
                        className={`absolute left-0 top-full z-50 pt-2 transition-all duration-200 ease-out origin-top ${
                          item.label === "Maintenance" || item.label === "Contact" ? "right-0 left-auto" : "left-0"
                        } ${
                          isOpen
                            ? "opacity-100 translate-y-0 scale-100 pointer-events-auto visible"
                            : "opacity-0 -translate-y-2 scale-95 pointer-events-none invisible"
                        }`}
                      >
                        <div
                          className={`w-72 sm:w-80 rounded-2xl p-2 shadow-2xl backdrop-blur-md ring-1 ${
                            !isLight
                              ? "border border-white/15 bg-[#121212]/95 text-white ring-white/10 shadow-[0_16px_40px_rgba(0,0,0,0.7)]"
                              : "border border-gray-100 bg-white/98 text-gray-800 ring-black/5 shadow-[0_16px_40px_rgba(0,0,0,0.12)]"
                          }`}
                        >
                          <div className="space-y-0.5">
                            {subItems.map((sub) => {
                              const SubIcon = sub.icon;
                              return (
                                <Link
                                  key={sub.name}
                                  href={sub.href}
                                  className={`group flex items-start gap-3 rounded-xl p-2.5 transition-all duration-150 ${
                                    !isLight
                                      ? "hover:bg-white/10 hover:text-white"
                                      : "hover:bg-blue-50/70 hover:text-[#0066ff]"
                                  }`}
                                  onClick={() => setOpenMega(null)}
                                >
                                  {SubIcon && (
                                    <div
                                      className={`mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-lg transition-colors ${
                                        !isLight
                                          ? "bg-white/10 text-white group-hover:bg-[#0066ff] group-hover:text-white"
                                          : "bg-blue-50 text-[#0066ff] group-hover:bg-[#0066ff] group-hover:text-white"
                                      }`}
                                    >
                                      <SubIcon size={14} />
                                    </div>
                                  )}
                                  <div className="min-w-0 flex-1">
                                    <div
                                      className={`text-xs font-bold leading-tight ${
                                        !isLight
                                          ? "text-white group-hover:text-[#60a5fa]"
                                          : "text-gray-900 group-hover:text-[#0066ff]"
                                      }`}
                                    >
                                      {sub.name}
                                    </div>
                                    {sub.desc && (
                                      <div
                                        className={`text-[11px] leading-tight mt-0.5 truncate ${
                                          !isLight ? "text-gray-400" : "text-gray-500"
                                        }`}
                                      >
                                        {sub.desc}
                                      </div>
                                    )}
                                  </div>
                                </Link>
                              );
                            })}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </nav>

            {/* Action Icons Right */}
            <div className="flex items-center gap-1.5 sm:gap-2.5 xl:gap-3.5 shrink-0">
              <button
                type="button"
                className={`grid h-8 w-8 sm:h-9 sm:w-9 place-items-center transition ${
                  !isLight ? "text-white hover:text-[#0066ff]" : "text-[#0b1220] hover:text-[#0066ff]"
                }`}
                aria-label="Search (Ctrl+K)"
                title="Search (Ctrl+K)"
                onClick={() => openSearchPalette(true)}
              >
                <Search size={19} className="stroke-[2.2]" />
              </button>

              <Link
                href="/wishlist"
                className={`relative grid h-8 w-8 sm:h-9 sm:w-9 place-items-center transition ${
                  !isLight ? "text-white hover:text-[#0066ff]" : "text-[#0b1220] hover:text-[#0066ff]"
                }`}
                aria-label="Wishlist"
              >
                <Heart size={19} className="stroke-[2.2]" />
                <span className="absolute -right-1 -top-1 grid h-4 min-w-4 sm:h-4.5 sm:min-w-4.5 place-items-center rounded-full bg-[#e52e2e] px-1 text-[9px] sm:text-[10px] font-bold text-white">
                  {wishlistCount}
                </span>
              </Link>

              {/* Shopping Cart Button */}
              <button
                type="button"
                className={`relative grid h-8 w-8 sm:h-9 sm:w-9 place-items-center transition cursor-pointer ${
                  !isLight ? "text-white hover:text-[#0066ff]" : "text-[#0b1220] hover:text-[#0066ff]"
                }`}
                aria-label="Open cart"
                onClick={() => setCartOpen(true)}
              >
                <ShoppingCart size={19} className="stroke-[2.2]" />
                <span className="absolute -right-1 -top-1 grid h-4 min-w-4 sm:h-4.5 sm:min-w-4.5 place-items-center rounded-full bg-[#e52e2e] px-1 text-[9px] sm:text-[10px] font-bold text-white">
                  {count}
                </span>
              </button>

              <Link
                href={accountHref}
                className={`relative grid h-8 w-8 sm:h-9 sm:w-9 place-items-center transition ${
                  !isLight ? "text-white hover:text-[#0066ff]" : "text-[#0b1220] hover:text-[#0066ff]"
                }`}
                aria-label={isLoggedIn ? "My Account" : "Account Login"}
                title={isLoggedIn ? "My Account" : "Login"}
              >
                <User size={19} className="stroke-[2.2]" />
                {isLoggedIn ? (
                  <span className="absolute bottom-0.5 right-0.5 h-2 w-2 rounded-full bg-emerald-500 ring-2 ring-white" />
                ) : null}
              </Link>

              <button
                type="button"
                className={`grid h-8 w-8 sm:h-9 sm:w-9 place-items-center rounded-lg border lg:hidden ${
                  !isLight
                    ? "border-white/20 text-white hover:bg-white/10"
                    : "border-gray-200 text-[#0b1220] hover:bg-gray-100"
                }`}
                onClick={() => setMenuOpen(true)}
                aria-label="Open menu"
              >
                <Menu size={19} />
              </button>
            </div>
          </div>

          {/* Expandable Search Bar */}
          <AnimatePresence>
            {searchOpen ? (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className={`overflow-hidden border-t ${
                  !isLight ? "border-white/10 bg-[#121212]" : "border-gray-100 bg-gray-50"
                }`}
              >
                <form onSubmit={onSearch} className="container-se flex items-center gap-3 py-3">
                  <Search size={18} className="text-gray-400" />
                  <input
                    autoFocus
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search SKU, brand, or product..."
                    className={`min-w-0 flex-1 bg-transparent py-2 text-sm outline-none ${
                      !isLight ? "text-white placeholder-gray-400" : "text-[#0b1220] placeholder-gray-500"
                    }`}
                  />
                  <button
                    type="submit"
                    className="rounded-lg bg-[#0066ff] px-4 py-2 text-sm font-semibold text-white hover:bg-[#0052cc]"
                  >
                    Search
                  </button>
                </form>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>
      </header>

      {/* Cart Slide-Over Drawer */}
      <AnimatePresence>
        {cartOpen ? (
          <div
            className="fixed inset-0 z-[70] bg-black/60 backdrop-blur-sm"
            onClick={() => setCartOpen(false)}
          >
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 220 }}
              className="absolute right-0 top-0 flex h-full w-[min(100%,420px)] flex-col bg-white text-[#0b1220] shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Drawer Header */}
              <div className="flex items-center justify-between border-b border-gray-100 px-6 py-4">
                <div className="flex items-center gap-2">
                  <ShoppingBag size={20} className="text-[#0066ff]" />
                  <h2 className="font-display text-lg font-bold text-navy">Your Cart</h2>
                  <span className="rounded-full bg-blue-50 px-2.5 py-0.5 text-xs font-bold text-[#0066ff]">
                    {count} {count === 1 ? "item" : "items"}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setCartOpen(false)}
                  className="rounded-full p-1.5 text-gray-400 hover:bg-gray-100 hover:text-navy transition-colors"
                  aria-label="Close cart"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Free Shipping Bar */}
              {subtotal > 0 && (
                <div className="border-b border-gray-100 bg-gray-50/70 px-6 py-3 text-xs">
                  {freeShippingUnlocked ? (
                    <p className="font-semibold text-emerald-600">🎉 You unlocked FREE Shipping!</p>
                  ) : (
                    <p className="text-gray-600">
                      Add <strong className="text-navy">{formatMoney(remainingForFreeShipping)}</strong>{" "}
                      more to get <strong className="text-[#0066ff]">FREE Shipping</strong>
                    </p>
                  )}
                  <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-gray-200">
                    <div
                      className="h-full bg-[#0066ff] transition-all duration-300"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                </div>
              )}

              {/* Drawer Body - Items List */}
              <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
                {lines.length === 0 ? (
                  <div className="flex h-full flex-col items-center justify-center text-center py-12">
                    <div className="grid h-16 w-16 place-items-center rounded-2xl bg-blue-50 text-[#0066ff]">
                      <ShoppingCart size={30} />
                    </div>
                    <h3 className="mt-4 font-display text-lg font-bold text-navy">Your cart is empty</h3>
                    <p className="mt-1 text-xs text-gray-500 max-w-xs">
                      Explore our hardware catalog to add items to your order.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setCartOpen(false);
                        router.push("/shop");
                      }}
                      className="mt-5 rounded-xl bg-[#0066ff] px-5 py-2.5 text-sm font-semibold text-white shadow-md hover:bg-[#0052cc]"
                    >
                      Start Shopping
                    </button>
                  </div>
                ) : (
                  lines.map(({ product, qty }) => {
                    const thumbUrl = product.image || product.images?.[0]?.url;
                    return (
                    <div key={product.id} className="flex gap-3 border-b border-gray-100 pb-4">
                      <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl border border-gray-100 bg-gray-50 p-1 flex items-center justify-center">
                        {thumbUrl ? (
                          <Image
                            src={thumbUrl}
                            alt={product.title}
                            fill
                            sizes="64px"
                            className="object-contain"
                          />
                        ) : (
                          <span className="font-mono text-[10px] font-bold text-gray-500">
                            {product.sku}
                          </span>
                        )}
                      </div>

                      <div className="flex flex-1 flex-col justify-between">
                        <div>
                          <div className="flex justify-between items-start gap-2">
                            <Link
                              href={`/product/${product.slug}`}
                              onClick={() => setCartOpen(false)}
                              className="line-clamp-1 text-sm font-semibold text-navy hover:text-[#0066ff]"
                            >
                              {product.title}
                            </Link>
                            <button
                              type="button"
                              onClick={() => remove(product.id)}
                              className="text-gray-400 hover:text-red-500 transition-colors"
                              title="Remove item"
                            >
                              <Trash2 size={15} />
                            </button>
                          </div>
                          <p className="font-mono text-xs text-gray-400">SKU: {product.sku}</p>
                        </div>

                        <div className="mt-2 flex items-center justify-between">
                          <div className="flex items-center rounded-lg border border-gray-200 bg-gray-50">
                            <button
                              type="button"
                              onClick={() => setQty(product.id, Math.max(1, qty - 1))}
                              className="px-2 py-0.5 text-gray-600 hover:text-navy"
                            >
                              <Minus size={12} />
                            </button>
                            <span className="px-2 text-xs font-bold text-navy">{qty}</span>
                            <button
                              type="button"
                              onClick={() => setQty(product.id, qty + 1)}
                              className="px-2 py-0.5 text-gray-600 hover:text-navy"
                            >
                              <Plus size={12} />
                            </button>
                          </div>
                          <span className="font-semibold text-sm text-navy">
                            {formatMoney(product.price * qty)}
                          </span>
                        </div>
                      </div>
                    </div>
                    );
                  })
                )}
              </div>

              {/* Drawer Footer */}
              {lines.length > 0 && (
                <div className="border-t border-gray-100 bg-white px-6 py-4 space-y-3">
                  <div className="flex justify-between text-base font-bold text-navy">
                    <span>Subtotal</span>
                    <span className="text-[#0066ff]">{formatMoney(subtotal)}</span>
                  </div>
                  <p className="text-[11px] text-gray-500">Shipping & taxes calculated at checkout.</p>
                  <div className="flex flex-col gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => {
                        setCartOpen(false);
                        router.push("/checkout");
                      }}
                      className="flex items-center justify-center gap-2 rounded-xl bg-[#0066ff] px-5 py-3 text-sm font-bold text-white shadow-lg transition-all hover:bg-[#0052cc] active:scale-[0.99]"
                    >
                      Proceed to Checkout <ArrowRight size={16} />
                    </button>
                    <Link
                      href="/cart"
                      onClick={() => setCartOpen(false)}
                      className="block text-center text-xs font-semibold text-gray-500 hover:text-navy py-1"
                    >
                      View Full Shopping Cart
                    </Link>
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        ) : null}
      </AnimatePresence>

      {/* Mobile Drawer */}
      {menuOpen ? (
        <div
          className="fixed inset-0 z-[60] bg-black/50 backdrop-blur-sm lg:hidden"
          onClick={() => setMenuOpen(false)}
        >
          <div
            className="absolute right-0 top-0 h-full w-[min(100%,360px)] overflow-y-auto bg-white p-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex items-center justify-between">
              <Logo />
              <button type="button" onClick={() => setMenuOpen(false)} aria-label="Close">
                <X size={20} />
              </button>
            </div>

            <div className="mb-4 flex items-center justify-between rounded-xl bg-gray-50 p-3 border border-gray-100">
              <span className="text-xs font-semibold text-gray-700">
                Theme: {isLight ? "White (Light)" : "Black (Dark)"}
              </span>
              <button
                type="button"
                role="switch"
                aria-checked={!isLight}
                onClick={toggleTheme}
                className={`relative inline-flex h-6 w-12 shrink-0 cursor-pointer items-center rounded-full p-0.5 transition-colors duration-300 ease-in-out focus:outline-none ring-1 ${
                  isLight ? "bg-emerald-500 ring-emerald-400/60" : "bg-[#0066ff] ring-blue-400/60"
                }`}
              >
                <span className="absolute left-1.5 text-white select-none pointer-events-none flex items-center justify-center">
                  <Sun size={11} className={`transition-opacity duration-200 ${isLight ? "opacity-100" : "opacity-30"}`} />
                </span>
                <span className="absolute right-1.5 text-white select-none pointer-events-none flex items-center justify-center">
                  <Moon size={11} className={`transition-opacity duration-200 ${!isLight ? "opacity-100" : "opacity-30"}`} />
                </span>
                <span
                  className={`pointer-events-none z-10 flex h-5 w-5 transform items-center justify-center rounded-full bg-white shadow transition-transform duration-300 ease-in-out ${
                    isLight ? "translate-x-0" : "translate-x-6"
                  }`}
                >
                  {isLight ? (
                    <Sun size={10} className="text-emerald-600 fill-emerald-600" />
                  ) : (
                    <Moon size={10} className="text-[#0066ff] fill-[#0066ff]" />
                  )}
                </span>
              </button>
            </div>

            <form onSubmit={onSearch} className="mb-5 flex items-center rounded-full border border-gray-200 bg-gray-50 pl-4">
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="min-w-0 flex-1 bg-transparent py-2 text-sm rounded-l-full outline-none"
                placeholder="Search SKU…"
              />
              <button type="submit" className="m-1 grid h-8 w-8 place-items-center rounded-full bg-[#0066ff] text-white">
                <Search size={14} />
              </button>
            </form>
            <div className="mb-4 flex flex-wrap gap-2">
              {serviceTabs.map((tab) => (
                <Link
                  key={tab.label}
                  href={tab.href}
                  onClick={() => setMenuOpen(false)}
                  className="rounded-full bg-blue-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#0066ff]"
                >
                  {tab.label}
                </Link>
              ))}
            </div>
            <div className="space-y-1 text-sm border-t border-gray-100 pt-3">
              <div className="border-b border-gray-100 py-2.5">
                <Link
                  href={accountHref}
                  className="flex items-center gap-2 font-semibold text-[#0066ff]"
                  onClick={() => setMenuOpen(false)}
                >
                  <User size={16} />
                  {isLoggedIn ? "My Account" : "Login / Register"}
                </Link>
              </div>
              {mainNavItems.map((item) => {
                const isSubOpen = mobileSubmenuOpen === item.label;
                const hasSubs = item.hasDropdown && item.subItems && item.subItems.length > 0;
                return (
                  <div key={item.label} className="border-b border-gray-100 py-2">
                    <div className="flex items-center justify-between">
                      <Link
                        href={item.href}
                        className="font-semibold text-[#0b1220] py-1 flex-1"
                        onClick={() => setMenuOpen(false)}
                      >
                        {item.label}
                      </Link>
                      {hasSubs && (
                        <button
                          type="button"
                          onClick={() => setMobileSubmenuOpen(isSubOpen ? null : item.label)}
                          className="p-1.5 text-gray-500 hover:text-[#0066ff]"
                          aria-label={`Toggle ${item.label} submenu`}
                        >
                          <ChevronDown
                            size={16}
                            className={`transition-transform duration-200 ${isSubOpen ? "rotate-180 text-[#0066ff]" : ""}`}
                          />
                        </button>
                      )}
                    </div>
                    {hasSubs && isSubOpen && (
                      <div className="mt-1 space-y-1 pl-3 border-l-2 border-blue-100 py-1">
                        {item.subItems!.map((sub) => (
                          <Link
                            key={sub.name}
                            href={sub.href}
                            onClick={() => setMenuOpen(false)}
                            className="block py-1.5 text-xs font-medium text-gray-600 hover:text-[#0066ff]"
                          >
                            {sub.name}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Mobile Contact Information */}
            <div className="mt-6 border-t border-gray-100 pt-5 space-y-3 text-xs">
              <p className="font-bold uppercase tracking-wider text-gray-400">Direct Support</p>
              <a
                href={`tel:${phoneRaw}`}
                className="flex items-center gap-2.5 font-bold text-[#0066ff]"
              >
                <Phone size={15} />
                {phone}
              </a>
              <a
                href={`mailto:${email}`}
                className="flex items-center gap-2.5 font-medium text-gray-700 break-all"
              >
                <Mail size={15} className="text-[#0066ff] shrink-0" />
                {email}
              </a>
              <div className="flex items-start gap-2.5 text-gray-500">
                <MapPin size={15} className="text-[#0066ff] shrink-0 mt-0.5" />
                <span>{address}</span>
              </div>

              {/* Social Media Links */}
              <div className="pt-3 border-t border-gray-100 flex items-center justify-between">
                <span className="font-bold uppercase tracking-wider text-gray-400">Follow Us</span>
                <div className="flex items-center gap-2">
                  <a
                    href={STORE_CONTACT.social.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Power Line Devices on Facebook"
                    className="grid h-8 w-8 place-items-center rounded-full bg-blue-50 text-[#1877F2] hover:bg-[#1877F2] hover:text-white transition"
                  >
                    <Facebook size={15} />
                  </a>
                  <a
                    href={STORE_CONTACT.social.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Power Line Devices on Instagram"
                    className="grid h-8 w-8 place-items-center rounded-full bg-pink-50 text-[#E4405F] hover:bg-[#E4405F] hover:text-white transition"
                  >
                    <Instagram size={15} />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
