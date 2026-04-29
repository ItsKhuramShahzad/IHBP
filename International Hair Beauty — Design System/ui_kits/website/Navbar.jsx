// Navbar — sticky, transparent over hero, white on scroll
const Navbar = ({ active = "home", onNav }) => {
  const [scrolled, setScrolled] = React.useState(false);
  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const links = [
    ["home","Home"],["services","Services"],["offers","Offers"],
    ["gallery","Gallery"],["about","About"],["contact","Contact"]
  ];
  return (
    <nav style={{
      position:"fixed", top:0, left:0, right:0, zIndex:50, height:72,
      display:"flex", alignItems:"center", padding:"0 48px",
      background: scrolled ? "rgba(255,255,255,0.92)" : "transparent",
      backdropFilter: scrolled ? "blur(12px)" : "none",
      borderBottom: scrolled ? "1px solid var(--border)" : "1px solid transparent",
      transition:"all .3s var(--ease-out)"
    }}>
      <div style={{display:"flex",alignItems:"center",gap:12,flex:"0 0 auto"}}>
        <img src="../../assets/monogram.svg" width="40" height="40" style={{borderRadius:4}}/>
        <div style={{display:"flex",flexDirection:"column",lineHeight:1.1}}>
          <span style={{fontFamily:"var(--font-display)",fontSize:18,letterSpacing:2,color: scrolled?"var(--ihb-black)":"var(--ihb-cream)"}}>INTERNATIONAL</span>
          <span style={{fontFamily:"var(--font-serif-2)",fontStyle:"italic",fontSize:12,color: scrolled?"var(--ihb-gold-deep)":"var(--ihb-gold-soft)"}}>Hair Beauty Parlor</span>
        </div>
      </div>
      <div style={{flex:1, display:"flex", justifyContent:"center", gap:36}}>
        {links.map(([k,l]) => (
          <a key={k} onClick={()=>onNav&&onNav(k)} style={{
            fontFamily:"var(--font-sans)", fontSize:13, fontWeight:500,
            letterSpacing:".06em", cursor:"pointer",
            color: scrolled?"var(--ihb-charcoal)":"var(--ihb-cream)",
            position:"relative", paddingBottom:4,
            borderBottom: active===k ? "1px solid var(--ihb-gold)" : "1px solid transparent"
          }}>{l}</a>
        ))}
      </div>
      <button onClick={()=>onNav&&onNav("booking")} style={{
        background: scrolled?"var(--ihb-black)":"var(--ihb-gold)",
        color: scrolled?"var(--ihb-cream)":"var(--ihb-black)",
        border:"none", padding:"12px 22px", fontSize:12, fontWeight:600,
        letterSpacing:".12em", textTransform:"uppercase", cursor:"pointer",
        fontFamily:"var(--font-sans)", transition:"all .22s var(--ease-out)"
      }}>Book Appointment</button>
    </nav>
  );
};
window.Navbar = Navbar;
