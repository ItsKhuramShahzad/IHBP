// HomePage — composition of home sections from Home.jsx
const HomePage = ({ onBook, onOpen, onAddCart, cart, onNav, lang }) => (
  <>
    <Hero onBook={onBook} onNav={onNav} lang={lang}/>
    <ServicesPreview onOpen={onOpen} onBook={onBook} onAddCart={onAddCart} cart={cart} onNav={onNav} lang={lang}/>
    <WhyUs/>
    <OffersStrip onNav={onNav} lang={lang}/>
    <StylistsStrip onNav={onNav}/>
    <GalleryPreview onNav={onNav}/>
    <Testimonial lang={lang}/>
    <MembershipStrip onNav={onNav} lang={lang}/>
  </>
);

// Main app — routes between pages, holds cart + lang + tweaks state
const Site = ({ initialPage = "home", isMobile = false, lang: langProp, setLangProp, tweaks: tweaksProp }) => {
  const [page, setPage] = React.useState(initialPage);
  const [serviceId, setServiceId] = React.useState(null);
  const [bookingFor, setBookingFor] = React.useState(null);
  const [cart, setCart] = React.useState([]);
  const [cartOpen, setCartOpen] = React.useState(false);
  const [authOpen, setAuthOpen] = React.useState(false);
  const [authMode, setAuthMode] = React.useState("login");
  const { user, logout } = useAuth();
  const [lang, setLangLocal] = React.useState(langProp || "en");
  React.useEffect(() => { if (langProp) setLangLocal(langProp); }, [langProp]);
  const setLang = (l) => { setLangLocal(l); setLangProp && setLangProp(l); };
  const tweaks = tweaksProp || { accent: "var(--ihb-gold-deep)", showWA: true, density: "comfortable" };

  const nav = (key) => {
    if (key === "account" && !user) {
      setAuthMode("login");
      setAuthOpen(true);
      return;
    }
    if (key === "login") { setAuthMode("login"); setAuthOpen(true); return; }
    if (key === "register") { setAuthMode("register"); setAuthOpen(true); return; }
    if (key === "logout") { logout(); setPage("home"); if (typeof window !== "undefined") window.scrollTo(0,0); return; }
    if (key.startsWith("service:")) {
      setServiceId(key.split(":")[1]);
      setPage("service");
    } else {
      setPage(key);
      setServiceId(null);
    }
    if (typeof window !== "undefined") window.scrollTo(0, 0);
  };
  const openService = (s) => nav("service:" + s.id);
  const startBooking = (s) => { setBookingFor(s); nav("booking"); };
  const addToCart = (s) => setCart(c => c.some(x=>x.id===s.id) ? c : [...c, {...s, qty:1}]);
  const checkout = () => { setCartOpen(false); nav("booking"); };

  const isHome = page === "home";

  return (
    <div style={{position:"relative",background:"var(--ihb-bone)",minHeight:"100vh",fontFamily:"var(--font-sans)",color:"var(--ihb-charcoal)", direction: lang === "ur" ? "rtl" : "ltr"}}>
      <Navbar active={page} onNav={nav} lang={lang} setLang={setLang} cart={cart} onCartOpen={()=>setCartOpen(true)} isDark={isHome} user={user}/>

      {page === "home" && <HomePage onBook={startBooking} onOpen={openService} onAddCart={addToCart} cart={cart} onNav={nav} lang={lang}/>}
      {page === "services" && <ServicesPage onOpen={openService} onBook={startBooking} onAddCart={addToCart} cart={cart} lang={lang}/>}
      {page === "service" && <ServiceDetail id={serviceId} onBook={startBooking} onAddCart={addToCart} cart={cart} onNav={nav} lang={lang}/>}
      {page === "gallery" && <GalleryPage lang={lang}/>}
      {page === "about" && <AboutPage onNav={nav}/>}
      {page === "reviews" && <ReviewsPage/>}
      {page === "contact" && <ContactPage/>}
      {page === "account" && user && <AccountPage onNav={nav} lang={lang} user={user} onLogout={()=>{logout(); nav("home");}}/>}
      {page === "booking" && <BookingFlow initial={bookingFor} cart={cart} setCart={setCart} onDone={()=>{setBookingFor(null); nav("home");}} lang={lang} user={user} onAuth={()=>{setAuthMode("login"); setAuthOpen(true);}}/>}

      <Footer onNav={nav} lang={lang}/>
      <CartDrawer open={cartOpen} onClose={()=>setCartOpen(false)} cart={cart} setCart={setCart} onCheckout={checkout} lang={lang}/>
      <AuthModal open={authOpen} mode={authMode} onClose={()=>setAuthOpen(false)} onSuccess={()=>{setAuthOpen(false); nav("account");}}/>
      {tweaks.showWA && <WhatsAppFAB/>}
    </div>
  );
};

Object.assign(window, { Site });
