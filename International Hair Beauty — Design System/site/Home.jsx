// Hero — full-bleed editorial photograph w/ gradient veil
const Hero = ({ onBook, onNav, lang }) => {
  const t = T[lang];
  return (
    <section data-screen-label="01 Hero" style={{
      position:"relative", minHeight:760, display:"flex", alignItems:"center",
      background:"var(--ihb-black)", overflow:"hidden", paddingTop:72
    }}>
      <div style={{
        position:"absolute", inset:0,
        backgroundImage:`url(${PHOTOS.hero})`,
        backgroundSize:"cover", backgroundPosition:"center",
        opacity:.55
      }}/>
      <div style={{position:"absolute",inset:0,background:"linear-gradient(110deg, rgba(11,11,12,0.92) 0%, rgba(11,11,12,0.65) 45%, rgba(11,11,12,0.35) 100%)"}}/>
      <div style={{position:"absolute",inset:0,background:"linear-gradient(180deg, rgba(11,11,12,0.4) 0%, transparent 30%, transparent 70%, rgba(11,11,12,0.5) 100%)"}}/>
      <div style={{
        position:"absolute", right:"-8%", top:"5%", width:560, height:560,
        borderRadius:"50%",
        background:"radial-gradient(circle, rgba(201,169,106,0.18) 0%, transparent 65%)",
        filter:"blur(50px)"
      }}/>

      <div style={{position:"relative",zIndex:2,width:"100%",maxWidth:1280,margin:"0 auto",padding:"100px 32px 80px",display:"grid",gridTemplateColumns:"1.4fr 1fr",gap:64,alignItems:"center"}}>
        <div>
          <div style={{display:"flex",alignItems:"center",gap:14,marginBottom:24}}>
            <span style={{height:1,width:48,background:"var(--ihb-gold)"}}/>
            <span className="ihb-eyebrow" style={{color:"var(--ihb-gold)"}}>{t.heroEy}</span>
          </div>
          <h1 style={{
            fontFamily:"var(--font-display)", fontSize:"clamp(56px, 7vw, 96px)",
            fontWeight:400, lineHeight:1.02, color:"var(--ihb-cream)",
            margin:"0 0 28px", letterSpacing:"-0.01em"
          }}>
            {t.heroL1}<br/>
            <span style={{fontFamily:"var(--font-serif-2)",fontStyle:"italic",color:"var(--ihb-gold-soft)",fontSize:"0.85em",fontWeight:300}}>{t.heroL2}</span><br/>
            {t.heroL3}
          </h1>
          <p style={{
            fontFamily:"var(--font-sans)", fontSize:17, lineHeight:1.7,
            color:"#D8CDB8", maxWidth:520, marginBottom:40
          }}>{t.heroSub}</p>
          <div style={{display:"flex",gap:14}}>
            <button onClick={onBook} style={{
              background:"var(--ihb-gold)",color:"var(--ihb-black)",border:"none",
              padding:"18px 32px",fontSize:13,fontWeight:600,letterSpacing:".14em",
              textTransform:"uppercase",cursor:"pointer",fontFamily:"var(--font-sans)",
              display:"flex",alignItems:"center",gap:10
            }}>
              {t.bookAppt} <Icon name="arrowRight" size={16}/>
            </button>
            <button onClick={()=>onNav("services")} style={{
              background:"transparent",color:"var(--ihb-cream)",
              border:"1px solid rgba(232,213,168,0.4)",
              padding:"18px 32px",fontSize:13,fontWeight:600,letterSpacing:".14em",
              textTransform:"uppercase",cursor:"pointer",fontFamily:"var(--font-sans)"
            }}>{t.viewServices}</button>
          </div>
          <div style={{display:"flex",gap:48,marginTop:64,paddingTop:32,borderTop:"1px solid rgba(232,213,168,0.18)"}}>
            {[["12+",t.yearsCare],["8000+",t.happyClients],["6",t.bridalArtists]].map(([n,l])=>(
              <div key={l}>
                <div style={{fontFamily:"var(--font-serif)",fontSize:34,color:"var(--ihb-gold)",fontWeight:500}}>{n}</div>
                <div style={{fontSize:11,color:"#B8AFA1",letterSpacing:".18em",textTransform:"uppercase",marginTop:4}}>{l}</div>
              </div>
            ))}
          </div>
        </div>
        {/* hero portrait card */}
        <div style={{position:"relative",aspectRatio:"3/4",borderRadius:2,overflow:"hidden",boxShadow:"0 30px 80px rgba(0,0,0,0.55)"}}>
          <img src={PHOTOS.heroPortrait} style={{width:"100%",height:"100%",objectFit:"cover",filter:"saturate(1.05)"}} alt=""/>
          <div style={{position:"absolute",inset:0,background:"linear-gradient(180deg, transparent 50%, rgba(11,11,12,0.7) 100%)"}}/>
          <div style={{position:"absolute",inset:18,border:"1px solid rgba(255,255,255,0.3)"}}/>
          <div style={{position:"absolute",bottom:30,left:30,right:30,color:"#fff"}}>
            <span style={{fontSize:11,letterSpacing:".22em",textTransform:"uppercase",opacity:.85}}>Now Booking</span>
            <div style={{fontFamily:"var(--font-serif-2)",fontStyle:"italic",fontSize:30,marginTop:10,lineHeight:1.2}}>Wedding Season<br/>Groom's Packages</div>
            <div style={{marginTop:18,display:"flex",alignItems:"center",gap:10}}>
              <a onClick={()=>onNav("service:groom-package")} style={{cursor:"pointer",fontSize:11,letterSpacing:".18em",textTransform:"uppercase",borderBottom:"1px solid var(--ihb-gold)",paddingBottom:3,color:"var(--ihb-gold-soft)"}}>Explore packages</a>
            </div>
          </div>
          <div style={{position:"absolute",top:24,right:24,width:48,height:48,borderRadius:"50%",border:"1px solid rgba(255,255,255,0.5)",display:"flex",alignItems:"center",justifyContent:"center",backdropFilter:"blur(6px)",background:"rgba(0,0,0,0.2)"}}>
            <Icon name="sparkles" size={20} color="#fff"/>
          </div>
        </div>
      </div>
      {/* scroll cue */}
      <div style={{position:"absolute",bottom:24,left:"50%",transform:"translateX(-50%)",display:"flex",flexDirection:"column",alignItems:"center",gap:8,color:"#B8AFA1"}}>
        <span style={{fontSize:10,letterSpacing:".22em",textTransform:"uppercase"}}>Scroll</span>
        <div style={{width:1,height:40,background:"linear-gradient(180deg, var(--ihb-gold), transparent)"}}/>
      </div>
    </section>
  );
};

// Service card — image, tag, price, hover lift
const ServiceCard = ({ s, onOpen, onBook, onAddCart, inCart, lang }) => {
  const [hover, setHover] = React.useState(false);
  const t = T[lang];
  const tagColor = s.tag === "Groom" ? {bg:"var(--ihb-gold)",fg:"var(--ihb-black)"} : s.tag === "Kids" ? {bg:"var(--ihb-pink-mid)",fg:"var(--ihb-charcoal)"} : s.tag === "Combo" || s.tag === "Package" ? {bg:"var(--ihb-charcoal)",fg:"var(--ihb-cream)"} : {bg:"var(--ihb-bone)",fg:"var(--ihb-charcoal)"};
  return (
    <div onClick={()=>onOpen&&onOpen(s)} onMouseEnter={()=>setHover(true)} onMouseLeave={()=>setHover(false)} style={{
      background:"#fff",borderRadius:8,overflow:"hidden",cursor:"pointer",
      boxShadow: hover?"var(--shadow-md)":"var(--shadow-sm)",
      transform: hover?"translateY(-6px)":"translateY(0)",
      transition:"all .3s var(--ease-out)",
      display:"flex",flexDirection:"column"
    }}>
      <div style={{position:"relative",aspectRatio:"16/11",overflow:"hidden",background:"#eee"}}>
        <img src={s.img} alt={s.t} style={{width:"100%",height:"100%",objectFit:"cover",transform:hover?"scale(1.05)":"scale(1)",transition:"transform .6s var(--ease-out)"}}/>
        <div style={{position:"absolute",top:14,left:14,display:"flex",gap:6}}>
          <span style={{padding:"5px 11px",borderRadius:999,fontSize:9,fontWeight:600,textTransform:"uppercase",letterSpacing:".18em",background:tagColor.bg,color:tagColor.fg}}>{s.tag}</span>
          {s.popular && <span style={{padding:"5px 11px",borderRadius:999,fontSize:9,fontWeight:600,textTransform:"uppercase",letterSpacing:".18em",background:"rgba(255,255,255,.95)",color:"var(--ihb-charcoal)"}}>★ Popular</span>}
        </div>
        <button onClick={(e)=>{e.stopPropagation();onAddCart&&onAddCart(s)}} title={inCart?t.inCart:t.addToCart} style={{
          position:"absolute",top:14,right:14,width:34,height:34,borderRadius:"50%",
          border:"none",background:inCart?"var(--ihb-gold)":"rgba(255,255,255,0.95)",
          display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer",
          backdropFilter:"blur(6px)"
        }}>
          <Icon name={inCart?"check":"plus"} size={14} color="var(--ihb-charcoal)"/>
        </button>
      </div>
      <div style={{padding:"20px 22px",display:"flex",flexDirection:"column",flex:1}}>
        <h3 style={{fontFamily:"var(--font-serif)",fontSize:20,fontWeight:600,margin:"0 0 6px",color:"var(--ihb-charcoal)"}}>{s.t}</h3>
        <p style={{fontSize:13,lineHeight:1.55,color:"var(--fg-2)",margin:"0 0 14px",flex:1,minHeight:42}}>{s.short}</p>
        <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:14,fontSize:11,color:"var(--fg-3)"}}>
          <Icon name="star" size={11} color="var(--ihb-gold-deep)"/>
          <span style={{color:"var(--ihb-charcoal)",fontWeight:600}}>{s.rating}</span>
          <span>· {s.reviews} reviews</span>
        </div>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",paddingTop:14,borderTop:"1px solid var(--border)"}}>
          <div>
            <div style={{fontFamily:"var(--font-serif)",fontSize:18,fontWeight:600,color:"var(--ihb-gold-deep)"}}>{fmt(s.price)}</div>
            <div style={{fontSize:10,color:"var(--fg-3)",letterSpacing:".14em",textTransform:"uppercase",marginTop:2,display:"flex",alignItems:"center",gap:4}}>
              <Icon name="clock" size={10}/> {minToHr(s.dur)}
            </div>
          </div>
          <button onClick={(e)=>{e.stopPropagation();onBook&&onBook(s)}} style={{
            background:hover?"var(--ihb-black)":"transparent",
            color:hover?"var(--ihb-cream)":"var(--ihb-charcoal)",
            border:"1px solid var(--ihb-charcoal)",
            padding:"9px 16px",fontSize:10,fontWeight:600,letterSpacing:".14em",
            textTransform:"uppercase",cursor:"pointer",fontFamily:"var(--font-sans)",
            transition:"all .22s var(--ease-out)"
          }}>{t.bookNow}</button>
        </div>
      </div>
    </div>
  );
};

const ServicesPreview = ({ onOpen, onBook, onAddCart, cart, onNav, lang }) => {
  const t = T[lang];
  const featured = SERVICES.filter(s => s.popular).slice(0,3);
  return (
    <section data-screen-label="02 Services Preview" style={{padding:"96px 32px",background:"var(--ihb-cream-soft)"}}>
      <div style={{maxWidth:1280,margin:"0 auto"}}>
        <div style={{textAlign:"center",marginBottom:56}}>
          <span className="ihb-eyebrow">{t.featured}</span>
          <h2 style={{fontFamily:"var(--font-serif)",fontSize:"clamp(32px,4vw,52px)",fontWeight:500,margin:"14px 0 12px",color:"var(--ihb-charcoal)",letterSpacing:"-0.01em",lineHeight:1.15}}>
            {t.forEveryone.split(",").slice(0,-1).join(",")}, <span style={{fontFamily:"var(--font-serif-2)",fontStyle:"italic",color:"var(--ihb-gold-deep)"}}>{t.forEveryone.split(",").slice(-1)[0].trim()}</span>
          </h2>
          <img src="assets/divider-floral.svg" width="220" style={{margin:"22px auto 0",display:"block",opacity:.8}}/>
        </div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:24}}>
          {featured.map(s => (
            <ServiceCard key={s.id} s={s} onOpen={onOpen} onBook={onBook} onAddCart={onAddCart} inCart={cart.some(c=>c.id===s.id)} lang={lang}/>
          ))}
        </div>
        <div style={{textAlign:"center",marginTop:48}}>
          <a onClick={()=>onNav("services")} style={{display:"inline-flex",alignItems:"center",gap:10,fontSize:12,fontWeight:600,letterSpacing:".18em",textTransform:"uppercase",cursor:"pointer",borderBottom:"1px solid var(--ihb-gold-deep)",paddingBottom:4,color:"var(--ihb-charcoal)"}}>
            See all 13 services <Icon name="arrowRight" size={14}/>
          </a>
        </div>
      </div>
    </section>
  );
};

// "Why us" — strip of 4 reasons
const WhyUs = () => (
  <section data-screen-label="03 Why Us" style={{padding:"80px 32px",background:"var(--ihb-cream)"}}>
    <div style={{maxWidth:1280,margin:"0 auto",display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:0}}>
      {[
        {i:"sparkles",t:"Hand-finished",d:"Every cut, beard line-up, and groom look is finished by a senior barber — never rushed."},
        {i:"leaf",t:"Premium products",d:"American Crew, L'Oréal Men Expert, Dermalogica. Ammonia-free dyes only."},
        {i:"award",t:"Trained team",d:"Our barbers train in Lahore and Dubai biannually. Six master barbers on roster."},
        {i:"flower",t:"Hygiene-first",d:"Single-use tools where possible. Sanitised station between every guest."}
      ].map((r,i)=>(
        <div key={r.t} style={{padding:"32px 28px",borderLeft: i>0?"1px solid var(--border)":"none"}}>
          <div style={{width:48,height:48,borderRadius:"50%",border:"1px solid var(--border-gold)",display:"flex",alignItems:"center",justifyContent:"center",marginBottom:18}}>
            <Icon name={r.i} size={20} color="var(--ihb-gold-deep)"/>
          </div>
          <h4 style={{fontFamily:"var(--font-serif)",fontSize:18,fontWeight:600,margin:"0 0 8px",color:"var(--ihb-charcoal)"}}>{r.t}</h4>
          <p style={{fontSize:13,lineHeight:1.6,color:"var(--fg-2)",margin:0}}>{r.d}</p>
        </div>
      ))}
    </div>
  </section>
);

const OffersStrip = ({ onNav, lang }) => {
  const t = T[lang];
  return (
    <section data-screen-label="04 Offers" style={{padding:"96px 32px",background:"var(--ihb-black)",color:"var(--ihb-cream)",position:"relative",overflow:"hidden"}}>
      <div style={{position:"absolute",inset:0,backgroundImage:`url(${PHOTOS.gents})`,backgroundSize:"cover",backgroundPosition:"right center",opacity:.18}}/>
      <div style={{position:"absolute",inset:0,background:"linear-gradient(90deg, var(--ihb-black) 35%, transparent 100%)"}}/>
      <div style={{position:"relative",maxWidth:1280,margin:"0 auto",display:"grid",gridTemplateColumns:"1fr 1.4fr",gap:64,alignItems:"center"}}>
        <div>
          <span className="ihb-eyebrow" style={{color:"var(--ihb-gold)"}}>{t.weddingSeason}</span>
          <h2 style={{fontFamily:"var(--font-serif)",fontSize:"clamp(28px,3.5vw,46px)",fontWeight:500,margin:"14px 0 18px",color:"var(--ihb-cream)",lineHeight:1.15}}>
            {t.limitedDates.split(",")[0]},<br/>
            <span style={{fontFamily:"var(--font-serif-2)",fontStyle:"italic",color:"var(--ihb-gold)"}}>{t.limitedDates.split(",")[1]?.trim()}</span>
          </h2>
          <p style={{fontSize:15,lineHeight:1.7,color:"#B8AFA1",marginBottom:24,maxWidth:380}}>
            Curated combinations of our most-requested services, priced for the season.
          </p>
          <button onClick={()=>onNav("services")} style={{background:"var(--ihb-gold)",color:"var(--ihb-black)",border:"none",padding:"14px 26px",fontSize:12,fontWeight:600,letterSpacing:".14em",textTransform:"uppercase",cursor:"pointer",fontFamily:"var(--font-sans)"}}>{t.viewAllOffers}</button>
        </div>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14}}>
          {OFFERS.map(o => (
            <div key={o.t} style={{background:"rgba(26,23,24,0.85)",border:"1px solid rgba(201,169,106,0.25)",padding:"22px 24px",borderRadius:6,backdropFilter:"blur(8px)"}}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:10,gap:12}}>
                <span style={{fontFamily:"var(--font-serif)",fontSize:17,color:"var(--ihb-cream)",fontWeight:500,lineHeight:1.25}}>{o.t}</span>
                <span style={{fontSize:11,padding:"3px 8px",background:"var(--ihb-gold)",color:"var(--ihb-black)",fontWeight:700,letterSpacing:".06em",whiteSpace:"nowrap"}}>−{o.pct}%</span>
              </div>
              <p style={{fontSize:12,color:"#B8AFA1",margin:"0 0 12px",lineHeight:1.5}}>{o.d}</p>
              <div style={{display:"flex",alignItems:"baseline",gap:10,justifyContent:"space-between"}}>
                <div>
                  <span style={{textDecoration:"line-through",color:"#7c7370",fontSize:12,marginRight:8}}>{fmt(o.old)}</span>
                  <span style={{fontFamily:"var(--font-serif)",fontSize:18,color:"var(--ihb-gold)",fontWeight:600}}>{fmt(o.neu)}</span>
                </div>
                <span style={{fontSize:9,letterSpacing:".18em",textTransform:"uppercase",color:"#7c7370"}}>{o.until}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Stylist roster strip
const StylistsStrip = ({ onNav }) => (
  <section data-screen-label="05 Stylists" style={{padding:"96px 32px",background:"var(--ihb-cream-soft)"}}>
    <div style={{maxWidth:1280,margin:"0 auto"}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-end",marginBottom:48,gap:40}}>
        <div style={{maxWidth:560}}>
          <span className="ihb-eyebrow">Meet the artists</span>
          <h2 style={{fontFamily:"var(--font-serif)",fontSize:"clamp(28px,3.5vw,44px)",fontWeight:500,margin:"14px 0 14px",color:"var(--ihb-charcoal)",lineHeight:1.15}}>
            Hands you can <span style={{fontFamily:"var(--font-serif-2)",fontStyle:"italic",color:"var(--ihb-gold-deep)"}}>trust.</span>
          </h2>
          <p style={{fontSize:15,lineHeight:1.7,color:"var(--fg-2)",margin:0}}>Six senior artists, two juniors. Each trained in their craft for years before stepping behind a chair here.</p>
        </div>
        <a onClick={()=>onNav("about")} style={{cursor:"pointer",fontSize:11,fontWeight:600,letterSpacing:".18em",textTransform:"uppercase",color:"var(--ihb-charcoal)",borderBottom:"1px solid var(--ihb-gold-deep)",paddingBottom:3,whiteSpace:"nowrap"}}>Meet the team →</a>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(6,1fr)",gap:14}}>
        {STYLISTS.map(s => (
          <div key={s.id} onClick={()=>onNav("stylist:"+s.id)} style={{cursor:"pointer"}}>
            <div style={{aspectRatio:"3/4",overflow:"hidden",borderRadius:4,marginBottom:12,background:"#eee"}}>
              <img src={s.img} alt={s.name} style={{width:"100%",height:"100%",objectFit:"cover",filter:"saturate(.95) brightness(1.02)"}}/>
            </div>
            <div style={{fontFamily:"var(--font-serif)",fontSize:15,fontWeight:600,color:"var(--ihb-charcoal)",lineHeight:1.2}}>{s.name}</div>
            <div style={{fontSize:11,color:"var(--ihb-gold-deep)",letterSpacing:".06em",marginTop:3}}>{s.role}</div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

// Editorial testimonial w/ photo
const Testimonial = ({ lang }) => {
  const t = T[lang];
  const [idx, setIdx] = React.useState(0);
  const featured = REVIEWS.slice(0,4);
  const r = featured[idx];
  return (
    <section data-screen-label="06 Testimonial" style={{padding:"110px 32px",background:"var(--ihb-cream)",position:"relative"}}>
      <div style={{maxWidth:1080,margin:"0 auto",textAlign:"center"}}>
        <span className="ihb-eyebrow">{t.wordsClients}</span>
        <div key={idx} style={{fontFamily:"var(--font-serif-2)",fontStyle:"italic",fontSize:"clamp(24px,3vw,36px)",lineHeight:1.4,color:"var(--ihb-charcoal)",margin:"28px auto 36px",maxWidth:880,fontWeight:400,minHeight:120,animation:"fadeIn .5s var(--ease-out)"}}>
          "{r.text}"
        </div>
        <div style={{display:"flex",alignItems:"center",justifyContent:"center",gap:14}}>
          <img src={r.img} width="48" height="48" style={{borderRadius:"50%",objectFit:"cover"}}/>
          <div style={{textAlign:"left"}}>
            <div style={{fontWeight:600,color:"var(--ihb-charcoal)",fontSize:14}}>{r.name}</div>
            <div style={{fontSize:12,color:"var(--fg-3)"}}>{r.service} · {r.date}</div>
          </div>
          <div style={{display:"flex",gap:2,marginLeft:16}}>
            {[1,2,3,4,5].map(i=><Icon key={i} name="star" size={14} color="var(--ihb-gold)"/>)}
          </div>
        </div>
        <div style={{display:"flex",justifyContent:"center",gap:8,marginTop:36}}>
          {featured.map((_,i)=>(
            <button key={i} onClick={()=>setIdx(i)} style={{width:i===idx?32:8,height:8,borderRadius:4,background:i===idx?"var(--ihb-gold-deep)":"var(--border-strong)",border:"none",cursor:"pointer",transition:"width .3s"}}/>
          ))}
        </div>
      </div>
    </section>
  );
};

// Quick gallery preview strip
const GalleryPreview = ({ onNav }) => (
  <section data-screen-label="07 Gallery preview" style={{padding:"96px 32px",background:"var(--ihb-bone)"}}>
    <div style={{maxWidth:1280,margin:"0 auto"}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-end",marginBottom:32}}>
        <div>
          <span className="ihb-eyebrow">From the chair</span>
          <h2 style={{fontFamily:"var(--font-serif)",fontSize:"clamp(28px,3.5vw,44px)",fontWeight:500,margin:"14px 0 0",color:"var(--ihb-charcoal)"}}>
            Looks we've <span style={{fontFamily:"var(--font-serif-2)",fontStyle:"italic",color:"var(--ihb-gold-deep)"}}>finished.</span>
          </h2>
        </div>
        <a onClick={()=>onNav("gallery")} style={{cursor:"pointer",fontSize:11,fontWeight:600,letterSpacing:".18em",textTransform:"uppercase",color:"var(--ihb-charcoal)",borderBottom:"1px solid var(--ihb-gold-deep)",paddingBottom:3}}>Open gallery →</a>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"2fr 1fr 1fr",gridTemplateRows:"260px 260px",gap:14}}>
        {GALLERY.slice(0,5).map((g,i)=>(
          <div key={g.id} onClick={()=>onNav("gallery")} style={{
            position:"relative",overflow:"hidden",borderRadius:4,cursor:"pointer",
            gridColumn: i===0?"1/2":"auto",
            gridRow: i===0?"1/3":"auto"
          }}>
            <img src={g.img} alt={g.t} style={{width:"100%",height:"100%",objectFit:"cover",transition:"transform .6s var(--ease-out)"}}/>
            <div style={{position:"absolute",inset:0,background:"linear-gradient(180deg, transparent 60%, rgba(0,0,0,0.6))"}}/>
            <div style={{position:"absolute",bottom:14,left:16,right:16,color:"#fff"}}>
              <div style={{fontFamily:"var(--font-serif)",fontSize:i===0?22:14,fontWeight:600}}>{g.t}</div>
              <div style={{fontSize:10,opacity:.8,letterSpacing:".18em",textTransform:"uppercase",marginTop:4}}>{g.cat} · {g.artist}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

// Membership / loyalty
const MembershipStrip = ({ onNav, lang }) => (
  <section data-screen-label="08 Membership" style={{padding:"96px 32px",background:"var(--ihb-cream-soft)"}}>
    <div style={{maxWidth:1280,margin:"0 auto"}}>
      <div style={{textAlign:"center",marginBottom:48}}>
        <span className="ihb-eyebrow">{T[lang].members}</span>
        <h2 style={{fontFamily:"var(--font-serif)",fontSize:"clamp(28px,3.5vw,44px)",fontWeight:500,margin:"14px 0 12px",color:"var(--ihb-charcoal)"}}>
          The <span style={{fontFamily:"var(--font-serif-2)",fontStyle:"italic",color:"var(--ihb-gold-deep)"}}>House Card.</span>
        </h2>
        <p style={{fontSize:15,color:"var(--fg-2)",maxWidth:560,margin:"0 auto"}}>Join for priority bookings, member rates, and a birthday treat each year.</p>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:18}}>
        {MEMBERSHIP.map((m,i) => (
          <div key={m.tier} style={{
            background:m.color,color:m.text,padding:"36px 32px",borderRadius:8,
            position:"relative",overflow:"hidden",
            boxShadow: i===1?"var(--shadow-md)":"var(--shadow-sm)",
            border: i===1?"1px solid var(--ihb-gold-deep)":"1px solid var(--border)"
          }}>
            {i===1 && <div style={{position:"absolute",top:14,right:14,fontSize:9,padding:"4px 10px",background:"var(--ihb-black)",color:"var(--ihb-gold)",borderRadius:999,letterSpacing:".18em",textTransform:"uppercase",fontWeight:600}}>Most loved</div>}
            <Icon name={m.ringIcon} size={26} color={m.text}/>
            <h3 style={{fontFamily:"var(--font-serif)",fontSize:30,fontWeight:500,margin:"18px 0 4px"}}>{m.tier}</h3>
            <div style={{fontSize:13,opacity:.7,marginBottom:24}}>{m.fee}</div>
            <div style={{display:"flex",flexDirection:"column",gap:10,marginBottom:28,minHeight:120}}>
              {m.perks.map(p => (
                <div key={p} style={{display:"flex",alignItems:"flex-start",gap:10,fontSize:13}}>
                  <Icon name="check" size={14} color={m.text} strokeWidth={2}/>
                  <span style={{opacity:.92}}>{p}</span>
                </div>
              ))}
            </div>
            <button onClick={()=>onNav("account")} style={{
              width:"100%",padding:"13px",border:`1px solid ${m.text}`,
              background:"transparent",color:m.text,
              fontSize:11,fontWeight:600,letterSpacing:".14em",textTransform:"uppercase",
              cursor:"pointer",fontFamily:"var(--font-sans)"
            }}>{T[lang].joinNow}</button>
          </div>
        ))}
      </div>
    </div>
  </section>
);

Object.assign(window, { Hero, ServiceCard, ServicesPreview, WhyUs, OffersStrip, StylistsStrip, Testimonial, GalleryPreview, MembershipStrip });
