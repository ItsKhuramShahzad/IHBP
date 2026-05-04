// Sticky navbar with search, cart, account, language toggle
const Navbar = ({ active, onNav, lang, setLang, cart, onCartOpen, isDark = false, user }) => {
  const [scrolled, setScrolled] = React.useState(false);
  const [searchOpen, setSearchOpen] = React.useState(false);
  const [accountOpen, setAccountOpen] = React.useState(false);
  const [q, setQ] = React.useState("");
  React.useEffect(() => {
    const onS = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onS);
    return () => window.removeEventListener("scroll", onS);
  }, []);
  const t = T[lang];
  const links = [["home",t.home],["services",t.services],["gallery",t.gallery],["about",t.about],["reviews",t.reviews],["contact",t.contact]];
  const dark = isDark && !scrolled;
  const cartCount = cart.reduce((a,b)=>a+(b.qty||1),0);

  const matches = q.length > 1 ? SERVICES.filter(s => s.t.toLowerCase().includes(q.toLowerCase()) || s.cat.toLowerCase().includes(q.toLowerCase())).slice(0,5) : [];

  return (
    <nav style={{
      position:"fixed", top:0, left:0, right:0, zIndex:50, height:72,
      display:"flex", alignItems:"center", padding:"0 32px",
      background: scrolled ? "rgba(255,255,255,0.94)" : (isDark ? "transparent" : "rgba(255,255,255,0.6)"),
      backdropFilter: scrolled ? "blur(14px)" : (isDark ? "none" : "blur(8px)"),
      borderBottom: scrolled ? "1px solid var(--border)" : "1px solid transparent",
      transition:"all .3s var(--ease-out)"
    }}>
      <div onClick={()=>onNav("home")} style={{display:"flex",alignItems:"center",gap:10,cursor:"pointer",flex:"0 0 auto"}}>
        <div style={{width:36,height:36,borderRadius:"50%",background:dark?"transparent":"var(--ihb-black)",border:`1px solid ${dark?"var(--ihb-gold)":"var(--ihb-gold)"}`,display:"flex",alignItems:"center",justifyContent:"center"}}>
          <span style={{fontFamily:"var(--font-display)",fontSize:14,color:"var(--ihb-gold)",letterSpacing:1}}>IHB</span>
        </div>
        <div style={{display:"flex",flexDirection:"column",lineHeight:1.05}}>
          <span style={{fontFamily:"var(--font-display)",fontSize:15,letterSpacing:2,color: dark?"var(--ihb-cream)":"var(--ihb-charcoal)"}}>INTERNATIONAL</span>
          <span style={{fontFamily:"var(--font-serif-2)",fontStyle:"italic",fontSize:11,color: dark?"var(--ihb-gold-soft)":"var(--ihb-gold-deep)"}}>Hair Beauty Parlor</span>
        </div>
      </div>
      <div style={{flex:1,display:"flex",justifyContent:"center",gap:28}}>
        {links.map(([k,l]) => (
          <a key={k} onClick={()=>onNav(k)} style={{
            fontFamily:"var(--font-sans)",fontSize:12,fontWeight:500,letterSpacing:".06em",cursor:"pointer",
            color: dark?"var(--ihb-cream)":"var(--ihb-charcoal)",
            position:"relative",paddingBottom:4,
            borderBottom: active===k ? `1px solid ${dark?"var(--ihb-gold)":"var(--ihb-gold-deep)"}` : "1px solid transparent"
          }}>{l}</a>
        ))}
      </div>
      <div style={{display:"flex",alignItems:"center",gap:8}}>
        {/* Search */}
        <div style={{position:"relative"}}>
          <button onClick={()=>setSearchOpen(s=>!s)} title="Search" style={iconBtn(dark)}>
            <Icon name="search" size={16} color={dark?"var(--ihb-cream)":"var(--ihb-charcoal)"}/>
          </button>
          {searchOpen && (
            <div style={{position:"absolute",top:48,right:0,width:340,background:"#fff",boxShadow:"var(--shadow-lg)",borderRadius:6,padding:14,border:"1px solid var(--border)"}}>
              <div style={{display:"flex",alignItems:"center",gap:8,padding:"6px 10px",border:"1px solid var(--border)",borderRadius:4}}>
                <Icon name="search" size={14} color="var(--fg-3)"/>
                <input autoFocus value={q} onChange={e=>setQ(e.target.value)} placeholder={t.searchPh} style={{border:"none",outline:"none",flex:1,fontFamily:"var(--font-sans)",fontSize:13,background:"transparent"}}/>
              </div>
              {matches.length > 0 && (
                <div style={{marginTop:10,display:"flex",flexDirection:"column",gap:2}}>
                  {matches.map(m => (
                    <a key={m.id} onClick={()=>{onNav("service:"+m.id);setSearchOpen(false);setQ("")}} style={{display:"flex",gap:10,padding:8,cursor:"pointer",borderRadius:4,alignItems:"center"}} onMouseEnter={e=>e.currentTarget.style.background="var(--bg-alt)"} onMouseLeave={e=>e.currentTarget.style.background="transparent"}>
                      <img src={m.img} width="40" height="40" style={{objectFit:"cover",borderRadius:3}}/>
                      <div style={{flex:1}}>
                        <div style={{fontSize:13,fontWeight:600,color:"var(--ihb-charcoal)"}}>{m.t}</div>
                        <div style={{fontSize:11,color:"var(--fg-3)"}}>{m.cat} · {fmt(m.price)}</div>
                      </div>
                    </a>
                  ))}
                </div>
              )}
              {q.length > 1 && matches.length === 0 && <div style={{padding:14,fontSize:12,color:"var(--fg-3)",textAlign:"center"}}>No services match "{q}".</div>}
            </div>
          )}
        </div>
        {/* Lang */}
        <button onClick={()=>setLang(lang==="en"?"ur":"en")} style={{...iconBtn(dark),width:"auto",padding:"0 12px",gap:6,fontFamily:"var(--font-sans)",fontSize:11,fontWeight:600,letterSpacing:".06em",color:dark?"var(--ihb-cream)":"var(--ihb-charcoal)"}}>
          <Icon name="globe" size={14} color={dark?"var(--ihb-cream)":"var(--ihb-charcoal)"}/>
          {lang==="en"?"اردو":"EN"}
        </button>
        {/* Account */}
        <div style={{position:"relative"}}>
          {user ? (
            <button onClick={()=>setAccountOpen(o=>!o)} title="Account" style={{
              display:"flex",alignItems:"center",gap:8,padding:"4px 12px 4px 4px",
              background: dark?"rgba(255,255,255,0.08)":"rgba(11,11,12,0.04)",
              border:"none",borderRadius:99,cursor:"pointer",
              transition:"all .22s var(--ease-out)"
            }}>
              <div style={{width:28,height:28,borderRadius:"50%",background:"var(--ihb-gold)",color:"var(--ihb-black)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:11,fontWeight:700,fontFamily:"var(--font-display)"}}>
                {user.name.split(" ").map(p=>p[0]).slice(0,2).join("").toUpperCase()}
              </div>
              <span style={{fontSize:11,fontWeight:600,letterSpacing:".06em",color:dark?"var(--ihb-cream)":"var(--ihb-charcoal)",textTransform:"uppercase"}}>{user.name.split(" ")[0]}</span>
            </button>
          ) : (
            <button onClick={()=>onNav("login")} title="Sign in" style={{...iconBtn(dark),width:"auto",padding:"0 14px",gap:8,fontFamily:"var(--font-sans)",fontSize:11,fontWeight:600,letterSpacing:".14em",color:dark?"var(--ihb-cream)":"var(--ihb-charcoal)",textTransform:"uppercase"}}>
              <Icon name="user" size={14} color={dark?"var(--ihb-cream)":"var(--ihb-charcoal)"}/>
              Sign in
            </button>
          )}
          {accountOpen && user && (
            <div onClick={()=>setAccountOpen(false)} style={{position:"fixed",inset:0,zIndex:60}}>
              <div onClick={e=>e.stopPropagation()} style={{position:"absolute",top:60,right:32,width:280,background:"#fff",boxShadow:"var(--shadow-lg)",border:"1px solid var(--border)",borderRadius:6,overflow:"hidden"}}>
                <div style={{padding:"18px 20px",background:"var(--ihb-cream)",borderBottom:"1px solid var(--border)"}}>
                  <div style={{fontFamily:"var(--font-serif)",fontSize:16,fontWeight:600,color:"var(--ihb-charcoal)"}}>{user.name}</div>
                  <div style={{fontSize:11,color:"var(--ihb-gold-deep)",letterSpacing:".06em",marginTop:2}}>★ {user.tier} Member</div>
                  <div style={{fontSize:11,color:"var(--fg-3)",marginTop:6}}>{user.email}</div>
                </div>
                <div style={{padding:8}}>
                  {[["account","Overview","user"],["account","Bookings","calendar"],["account","Loyalty & gifts","gift"],["account","Settings","settings"]].map(([k,l,i],idx)=>(
                    <a key={idx} onClick={()=>{onNav(k);setAccountOpen(false);}} style={{display:"flex",alignItems:"center",gap:12,padding:"10px 12px",cursor:"pointer",fontSize:13,color:"var(--ihb-charcoal)",borderRadius:4,transition:"background .15s"}} onMouseEnter={e=>e.currentTarget.style.background="var(--bg-alt)"} onMouseLeave={e=>e.currentTarget.style.background="transparent"}>
                      <Icon name={i} size={14} color="var(--fg-2)"/>{l}
                    </a>
                  ))}
                  <div style={{height:1,background:"var(--border)",margin:"6px 0"}}/>
                  <a onClick={()=>{onNav("logout");setAccountOpen(false);}} style={{display:"flex",alignItems:"center",gap:12,padding:"10px 12px",cursor:"pointer",fontSize:13,color:"var(--fg-2)",borderRadius:4,transition:"background .15s"}} onMouseEnter={e=>e.currentTarget.style.background="var(--bg-alt)"} onMouseLeave={e=>e.currentTarget.style.background="transparent"}>
                    <Icon name="logout" size={14} color="var(--fg-2)"/>Sign out
                  </a>
                </div>
              </div>
            </div>
          )}
        </div>
        {/* Cart */}
        <button onClick={onCartOpen} title="Cart" style={{...iconBtn(dark),position:"relative"}}>
          <Icon name="bag" size={16} color={dark?"var(--ihb-cream)":"var(--ihb-charcoal)"}/>
          {cartCount > 0 && <span style={{position:"absolute",top:0,right:0,minWidth:16,height:16,padding:"0 4px",borderRadius:8,background:"var(--ihb-gold)",color:"var(--ihb-black)",fontSize:9,fontWeight:700,display:"flex",alignItems:"center",justifyContent:"center"}}>{cartCount}</span>}
        </button>
        <button onClick={()=>onNav("booking")} style={{
          marginLeft:6,
          background: dark?"var(--ihb-gold)":"var(--ihb-black)",
          color: dark?"var(--ihb-black)":"var(--ihb-cream)",
          border:"none",padding:"11px 20px",fontSize:11,fontWeight:600,
          letterSpacing:".14em",textTransform:"uppercase",cursor:"pointer",
          fontFamily:"var(--font-sans)"
        }}>{t.bookAppt}</button>
      </div>
    </nav>
  );
};

const iconBtn = (dark) => ({
  width:36,height:36,display:"flex",alignItems:"center",justifyContent:"center",
  background: dark?"rgba(255,255,255,0.08)":"rgba(11,11,12,0.04)",
  border:"none",borderRadius:"50%",cursor:"pointer",
  transition:"all .22s var(--ease-out)"
});

// Floating WhatsApp FAB w/ optional chat panel
const WhatsAppFAB = () => {
  const [open, setOpen] = React.useState(false);
  return (
    <>
      <div style={{position:"fixed",bottom:24,right:24,zIndex:60,display:"flex",flexDirection:"column",alignItems:"flex-end",gap:12}}>
        {open && (
          <div style={{width:320,background:"#fff",borderRadius:14,boxShadow:"var(--shadow-lg)",overflow:"hidden",border:"1px solid var(--border)"}}>
            <div style={{background:"#075E54",color:"#fff",padding:"14px 18px",display:"flex",alignItems:"center",gap:12}}>
              <div style={{width:36,height:36,borderRadius:"50%",background:"rgba(255,255,255,0.15)",display:"flex",alignItems:"center",justifyContent:"center"}}>
                <Icon name="messageCircle" size={18} color="#fff"/>
              </div>
              <div style={{flex:1}}>
                <div style={{fontFamily:"var(--font-serif)",fontSize:14,fontWeight:600}}>IHB Concierge</div>
                <div style={{fontSize:11,opacity:.85}}>Typically replies in minutes</div>
              </div>
              <button onClick={()=>setOpen(false)} style={{background:"none",border:"none",cursor:"pointer",color:"#fff"}}><Icon name="x" size={16} color="#fff"/></button>
            </div>
            <div style={{padding:18,background:"#ECE5DD",minHeight:120,backgroundImage:"radial-gradient(rgba(0,0,0,0.04) 1px, transparent 1px)",backgroundSize:"6px 6px"}}>
              <div style={{background:"#fff",padding:"10px 12px",borderRadius:"0 8px 8px 8px",fontSize:13,maxWidth:240,boxShadow:"0 1px 1px rgba(0,0,0,0.08)"}}>
                Assalam-o-Alaikum 👋 — would you like to book an appointment, ask about prices, or reach a stylist?
              </div>
              <div style={{fontSize:9,color:"#666",marginTop:4}}>10:24 AM</div>
            </div>
            <div style={{padding:14,display:"grid",gap:8,background:"#F8F8F8"}}>
              {["Book an appointment","See groom's packages","What's open today?"].map(p => (
                <a key={p} href="https://wa.me/923435189171" target="_blank" style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"10px 12px",background:"#fff",borderRadius:8,fontSize:12,color:"var(--ihb-charcoal)",textDecoration:"none",border:"1px solid var(--border)"}}>
                  {p} <Icon name="arrowRight" size={12}/>
                </a>
              ))}
              <a href="https://wa.me/923435189171" target="_blank" style={{textAlign:"center",padding:"11px",background:"#25D366",color:"#fff",borderRadius:8,fontSize:11,fontWeight:600,letterSpacing:".14em",textTransform:"uppercase",textDecoration:"none"}}>Open WhatsApp</a>
            </div>
          </div>
        )}
        <button onClick={()=>setOpen(o=>!o)} style={{
          width:60,height:60,borderRadius:"50%",background:"#25D366",border:"none",
          boxShadow:"0 12px 36px rgba(37,211,102,0.45)",cursor:"pointer",
          display:"flex",alignItems:"center",justifyContent:"center",
          animation: open?"none":"ihbPulse 5s ease-in-out infinite"
        }}>
          <Icon name={open?"x":"messageCircle"} size={26} color="#fff" strokeWidth={2}/>
        </button>
      </div>
    </>
  );
};

// Footer — multi-column black
const Footer = ({ onNav, lang }) => {
  const t = T[lang];
  return (
    <footer style={{background:"var(--ihb-black)",color:"var(--fg-on-dark)",padding:"72px 32px 32px"}}>
      <div style={{maxWidth:1280,margin:"0 auto"}}>
        <div style={{display:"grid",gridTemplateColumns:"1.6fr 1fr 1fr 1fr 1.2fr",gap:40,paddingBottom:40,borderBottom:"1px solid var(--border-on-dark)"}}>
          <div>
            <div style={{display:"flex",alignItems:"center",gap:12,marginBottom:18}}>
              <div style={{width:42,height:42,borderRadius:"50%",border:"1px solid var(--ihb-gold)",display:"flex",alignItems:"center",justifyContent:"center"}}>
                <span style={{fontFamily:"var(--font-display)",fontSize:14,color:"var(--ihb-gold)",letterSpacing:1}}>IHB</span>
              </div>
              <div style={{lineHeight:1.1}}>
                <div style={{fontFamily:"var(--font-display)",fontSize:15,letterSpacing:2,color:"var(--ihb-cream)"}}>INTERNATIONAL</div>
                <div style={{fontFamily:"var(--font-serif-2)",fontStyle:"italic",fontSize:11,color:"var(--ihb-gold)"}}>Hair Beauty Parlor</div>
              </div>
            </div>
            <p style={{fontSize:13,lineHeight:1.7,color:"var(--fg-on-dark-2)",maxWidth:320,margin:"0 0 18px"}}>
              Premium men's grooming for gentlemen, grooms and kids. Near AJK Bank, Lower Plate, Muzaffarabad.
            </p>
            <div style={{display:"flex",gap:10}}>
              {["instagram","facebook","messageCircle"].map(n=>(
                <a key={n} href="#" style={{width:34,height:34,borderRadius:"50%",border:"1px solid var(--border-on-dark)",display:"flex",alignItems:"center",justifyContent:"center"}}>
                  <Icon name={n} size={13} color="var(--ihb-gold-soft)"/>
                </a>
              ))}
            </div>
          </div>
          {[
            ["Explore", [["Home","home"],["Services","services"],["Gallery","gallery"],["About","about"]]],
            ["Visit", [["Lower Plate"],["Near AJK Bank"],["Muzaffarabad, 13100"]]],
            ["Hours", [["Mon–Sat · 10am–9pm"],["Sunday by appointment"]]],
            ["Contact", [["+92 343 5189171",null,"tel:+923435189171"],["WhatsApp 24/7",null,"https://wa.me/923435189171"],["hello@ihbparlor.pk"]]]
          ].map(col => (
            <div key={col[0]}>
              <div className="ihb-eyebrow" style={{color:"var(--ihb-gold)",marginBottom:14}}>{col[0]}</div>
              {col[1].map(([line,nav,href]) => (
                <div key={line} style={{marginBottom:10}}>
                  {nav ? <a onClick={()=>onNav(nav)} style={{fontSize:13,color:"var(--fg-on-dark-2)",cursor:"pointer",textDecoration:"none"}}>{line}</a>
                       : href ? <a href={href} style={{fontSize:13,color:"var(--fg-on-dark-2)",textDecoration:"none"}}>{line}</a>
                       : <div style={{fontSize:13,color:"var(--fg-on-dark-2)",lineHeight:1.6}}>{line}</div>}
                </div>
              ))}
            </div>
          ))}
        </div>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",paddingTop:24,fontSize:11,color:"var(--fg-3)",letterSpacing:".06em"}}>
          <span>© 2026 International Hair Beauty Parlor. All rights reserved.</span>
          <span style={{display:"flex",gap:18}}>
            <a style={{color:"var(--fg-3)",cursor:"pointer"}}>Privacy</a>
            <a style={{color:"var(--fg-3)",cursor:"pointer"}}>Terms</a>
            <span>· Crafted in Muzaffarabad</span>
          </span>
        </div>
      </div>
    </footer>
  );
};

Object.assign(window, { Navbar, WhatsAppFAB, Footer });
