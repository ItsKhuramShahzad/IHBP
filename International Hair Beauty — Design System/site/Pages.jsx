// Services page (filterable, search), Service Detail, Gallery, About, Contact, Reviews, Account

// === Services Page ===
const ServicesPage = ({ onOpen, onBook, onAddCart, cart, lang }) => {
  const t = T[lang];
  const [filter, setFilter] = React.useState("All");
  const [tag, setTag] = React.useState("All");
  const [sort, setSort] = React.useState("popular");
  const [q, setQ] = React.useState("");
  const cats = ["All", ...new Set(SERVICES.map(s=>s.cat))];
  const tags = ["All","Men","Groom","Kids","Combo","Package"];
  let visible = SERVICES;
  if (filter !== "All") visible = visible.filter(s=>s.cat===filter);
  if (tag !== "All") visible = visible.filter(s=>s.tag===tag);
  if (q) visible = visible.filter(s=>s.t.toLowerCase().includes(q.toLowerCase()) || s.short.toLowerCase().includes(q.toLowerCase()));
  if (sort === "price-low") visible = [...visible].sort((a,b)=>a.price-b.price);
  if (sort === "price-high") visible = [...visible].sort((a,b)=>b.price-a.price);
  if (sort === "rating") visible = [...visible].sort((a,b)=>b.rating-a.rating);

  return (
    <section data-screen-label="Services" style={{padding:"140px 32px 96px",background:"var(--ihb-cream-soft)",minHeight:"100vh"}}>
      <div style={{maxWidth:1280,margin:"0 auto"}}>
        <div style={{textAlign:"center",marginBottom:48}}>
          <span className="ihb-eyebrow">{t.services}</span>
          <h1 style={{fontFamily:"var(--font-serif)",fontSize:"clamp(36px,5vw,60px)",fontWeight:500,margin:"14px 0 12px",color:"var(--ihb-charcoal)"}}>
            Every service, <span style={{fontFamily:"var(--font-serif-2)",fontStyle:"italic",color:"var(--ihb-gold-deep)"}}>by appointment.</span>
          </h1>
          <p style={{color:"var(--fg-2)",fontSize:16,maxWidth:520,margin:"0 auto"}}>Browse, search, or filter. Tap any service to read more or book your seat.</p>
        </div>

        <div style={{background:"#fff",padding:"18px 22px",borderRadius:8,boxShadow:"var(--shadow-sm)",marginBottom:32,display:"flex",gap:14,alignItems:"center",flexWrap:"wrap"}}>
          <div style={{display:"flex",alignItems:"center",gap:8,padding:"8px 12px",border:"1px solid var(--border)",borderRadius:4,flex:"1 1 240px"}}>
            <Icon name="search" size={14} color="var(--fg-3)"/>
            <input value={q} onChange={e=>setQ(e.target.value)} placeholder={t.searchPh} style={{border:"none",outline:"none",flex:1,fontFamily:"var(--font-sans)",fontSize:13,background:"transparent"}}/>
          </div>
          <div style={{display:"flex",gap:6}}>
            {tags.map(g=>(
              <button key={g} onClick={()=>setTag(g)} style={chipStyle(tag===g)}>{g}</button>
            ))}
          </div>
          <select value={sort} onChange={e=>setSort(e.target.value)} style={{padding:"10px 14px",border:"1px solid var(--border)",borderRadius:4,fontSize:12,fontFamily:"var(--font-sans)",background:"#fff",cursor:"pointer"}}>
            <option value="popular">Most popular</option>
            <option value="price-low">Price: low to high</option>
            <option value="price-high">Price: high to low</option>
            <option value="rating">Highest rated</option>
          </select>
        </div>

        <div style={{display:"flex",justifyContent:"center",gap:6,marginBottom:32,flexWrap:"wrap"}}>
          {cats.map(c=>(
            <button key={c} onClick={()=>setFilter(c)} style={chipStyle(filter===c, true)}>{c}</button>
          ))}
        </div>

        <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:24}}>
          {visible.map(s=> <ServiceCard key={s.id} s={s} onOpen={onOpen} onBook={onBook} onAddCart={onAddCart} inCart={cart.some(c=>c.id===s.id)} lang={lang}/>)}
        </div>
        {visible.length === 0 && <div style={{textAlign:"center",padding:80,fontFamily:"var(--font-serif-2)",fontStyle:"italic",fontSize:22,color:"var(--fg-3)"}}>No services match your filters.</div>}
      </div>
    </section>
  );
};

const chipStyle = (active, dark) => ({
  padding:"9px 18px",border:`1px solid ${active?(dark?"var(--ihb-charcoal)":"var(--ihb-gold-deep)"):"var(--border-strong)"}`,
  background: active?(dark?"var(--ihb-charcoal)":"var(--ihb-cream)"):"transparent",
  color: active?(dark?"var(--ihb-cream)":"var(--ihb-charcoal)"):"var(--ihb-charcoal)",
  fontSize:11,fontWeight:600,letterSpacing:".06em",cursor:"pointer",
  fontFamily:"var(--font-sans)",borderRadius:999
});

// === Service Detail ===
const ServiceDetail = ({ id, onBook, onAddCart, cart, onNav, lang }) => {
  const s = SERVICES.find(x=>x.id===id);
  if (!s) return <div style={{padding:200}}>Service not found.</div>;
  const inCart = cart.some(c=>c.id===s.id);
  const related = SERVICES.filter(x=>x.cat===s.cat && x.id!==s.id).slice(0,3);
  const stylistsForService = STYLISTS.filter(st=>st.specialties.some(sp=>s.t.includes(sp.split(" ")[0]))).slice(0,3);
  const reviewsForService = REVIEWS.filter(r=>r.service.includes(s.t.split(" ")[0])).slice(0,3);

  return (
    <section data-screen-label="Service Detail" style={{paddingTop:72,minHeight:"100vh",background:"var(--ihb-cream-soft)"}}>
      <div style={{position:"relative",height:480,overflow:"hidden",background:"#000"}}>
        <img src={s.img} style={{width:"100%",height:"100%",objectFit:"cover",opacity:.85}}/>
        <div style={{position:"absolute",inset:0,background:"linear-gradient(180deg, rgba(0,0,0,0.3), rgba(0,0,0,0.6))"}}/>
        <div style={{position:"absolute",inset:0,display:"flex",alignItems:"flex-end",padding:"48px 32px"}}>
          <div style={{maxWidth:1280,width:"100%",margin:"0 auto"}}>
            <a onClick={()=>onNav("services")} style={{cursor:"pointer",fontSize:11,letterSpacing:".18em",textTransform:"uppercase",color:"#E8D5A8",display:"inline-flex",alignItems:"center",gap:8,marginBottom:18}}>
              <Icon name="arrowLeft" size={12} color="#E8D5A8"/> All services
            </a>
            <div style={{display:"flex",gap:10,marginBottom:14}}>
              <span style={{padding:"5px 12px",borderRadius:999,fontSize:10,fontWeight:600,textTransform:"uppercase",letterSpacing:".18em",background:"rgba(255,255,255,0.95)",color:"var(--ihb-charcoal)"}}>{s.tag}</span>
              <span style={{padding:"5px 12px",borderRadius:999,fontSize:10,fontWeight:600,textTransform:"uppercase",letterSpacing:".18em",background:"var(--ihb-gold)",color:"var(--ihb-black)"}}>{s.cat}</span>
            </div>
            <h1 style={{fontFamily:"var(--font-serif)",fontSize:"clamp(40px,6vw,72px)",fontWeight:500,margin:"0",color:"#fff",letterSpacing:"-0.01em"}}>{s.t}</h1>
          </div>
        </div>
      </div>
      <div style={{maxWidth:1280,margin:"0 auto",padding:"56px 32px",display:"grid",gridTemplateColumns:"1.6fr 1fr",gap:64}}>
        <div>
          <div style={{display:"flex",gap:24,marginBottom:32,paddingBottom:24,borderBottom:"1px solid var(--border)"}}>
            <div><div style={{fontSize:10,letterSpacing:".18em",textTransform:"uppercase",color:"var(--fg-3)",marginBottom:6}}>From</div><div style={{fontFamily:"var(--font-serif)",fontSize:24,fontWeight:600,color:"var(--ihb-gold-deep)"}}>{fmt(s.price)}</div></div>
            <div><div style={{fontSize:10,letterSpacing:".18em",textTransform:"uppercase",color:"var(--fg-3)",marginBottom:6}}>Duration</div><div style={{fontFamily:"var(--font-serif)",fontSize:24,fontWeight:600,color:"var(--ihb-charcoal)"}}>{minToHr(s.dur)}</div></div>
            <div><div style={{fontSize:10,letterSpacing:".18em",textTransform:"uppercase",color:"var(--fg-3)",marginBottom:6}}>Rating</div><div style={{fontFamily:"var(--font-serif)",fontSize:24,fontWeight:600,color:"var(--ihb-charcoal)",display:"flex",alignItems:"center",gap:6}}>{s.rating} <Icon name="star" size={18} color="var(--ihb-gold)"/></div></div>
          </div>
          <h2 style={{fontFamily:"var(--font-serif)",fontSize:24,fontWeight:600,color:"var(--ihb-charcoal)",margin:"0 0 14px"}}>About this service</h2>
          <p style={{fontSize:16,lineHeight:1.7,color:"var(--fg-1)",marginBottom:36}}>{s.desc}</p>

          <h3 style={{fontFamily:"var(--font-serif)",fontSize:20,fontWeight:600,color:"var(--ihb-charcoal)",margin:"0 0 16px"}}>What's included</h3>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14,marginBottom:48}}>
            {[
              "Senior-artist consultation",
              "Premium product use",
              "Hot-towel finish",
              "Refreshment service",
              "Take-home aftercare card",
              "Touch-up within 48h"
            ].map(x => (
              <div key={x} style={{display:"flex",gap:10,alignItems:"flex-start",fontSize:14,color:"var(--fg-1)"}}>
                <Icon name="check" size={16} color="var(--ihb-gold-deep)" strokeWidth={2}/> {x}
              </div>
            ))}
          </div>

          {stylistsForService.length > 0 && (
            <>
              <h3 style={{fontFamily:"var(--font-serif)",fontSize:20,fontWeight:600,color:"var(--ihb-charcoal)",margin:"0 0 16px"}}>Recommended artists</h3>
              <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:14,marginBottom:48}}>
                {stylistsForService.map(st => (
                  <div key={st.id} style={{background:"#fff",padding:14,borderRadius:6,boxShadow:"var(--shadow-xs)"}}>
                    <img src={st.img} width="100%" style={{aspectRatio:"1",objectFit:"cover",borderRadius:4,marginBottom:10}}/>
                    <div style={{fontFamily:"var(--font-serif)",fontSize:14,fontWeight:600,color:"var(--ihb-charcoal)"}}>{st.name}</div>
                    <div style={{fontSize:11,color:"var(--ihb-gold-deep)"}}>{st.role}</div>
                  </div>
                ))}
              </div>
            </>
          )}

          {reviewsForService.length > 0 && (
            <>
              <h3 style={{fontFamily:"var(--font-serif)",fontSize:20,fontWeight:600,color:"var(--ihb-charcoal)",margin:"0 0 16px"}}>Reviews</h3>
              <div style={{display:"flex",flexDirection:"column",gap:14}}>
                {reviewsForService.map(r => (
                  <div key={r.name+r.date} style={{background:"#fff",padding:20,borderRadius:6,display:"flex",gap:14,boxShadow:"var(--shadow-xs)"}}>
                    <img src={r.img} width="44" height="44" style={{borderRadius:"50%",objectFit:"cover",flexShrink:0}}/>
                    <div style={{flex:1}}>
                      <div style={{display:"flex",justifyContent:"space-between",marginBottom:6}}>
                        <div><div style={{fontWeight:600,fontSize:14,color:"var(--ihb-charcoal)"}}>{r.name}</div><div style={{fontSize:11,color:"var(--fg-3)"}}>{r.date}</div></div>
                        <div style={{display:"flex",gap:1}}>{[...Array(5)].map((_,i)=><Icon key={i} name="star" size={12} color={i<r.rating?"var(--ihb-gold)":"var(--border-strong)"}/>)}</div>
                      </div>
                      <p style={{fontSize:14,lineHeight:1.6,color:"var(--fg-1)",margin:0,fontFamily:"var(--font-serif-2)",fontStyle:"italic"}}>"{r.text}"</p>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>

        {/* Sticky booking sidebar */}
        <div>
          <div style={{position:"sticky",top:90,background:"#fff",padding:28,borderRadius:8,boxShadow:"var(--shadow-md)",border:"1px solid var(--border)"}}>
            <div style={{fontFamily:"var(--font-serif)",fontSize:32,fontWeight:600,color:"var(--ihb-gold-deep)",marginBottom:6}}>{fmt(s.price)}</div>
            <div style={{fontSize:13,color:"var(--fg-3)",marginBottom:20,display:"flex",alignItems:"center",gap:8}}>
              <Icon name="clock" size={13}/> {minToHr(s.dur)}
            </div>
            <button onClick={()=>onBook(s)} style={{
              width:"100%",padding:"15px",background:"var(--ihb-black)",color:"var(--ihb-cream)",
              border:"none",fontSize:12,fontWeight:600,letterSpacing:".14em",textTransform:"uppercase",
              cursor:"pointer",fontFamily:"var(--font-sans)",marginBottom:10
            }}>{T[lang].bookNow}</button>
            <button onClick={()=>onAddCart(s)} style={{
              width:"100%",padding:"14px",background:inCart?"var(--ihb-cream)":"transparent",color:"var(--ihb-charcoal)",
              border:"1px solid var(--ihb-charcoal)",fontSize:11,fontWeight:600,letterSpacing:".14em",textTransform:"uppercase",
              cursor:"pointer",fontFamily:"var(--font-sans)",display:"flex",alignItems:"center",justifyContent:"center",gap:8
            }}>
              <Icon name={inCart?"check":"plus"} size={14}/> {inCart?T[lang].inCart:T[lang].addToCart}
            </button>
            <div style={{paddingTop:18,marginTop:18,borderTop:"1px solid var(--border)",fontSize:12,color:"var(--fg-2)",lineHeight:1.7}}>
              <div style={{display:"flex",alignItems:"flex-start",gap:8,marginBottom:8}}>
                <Icon name="check" size={12} color="var(--ihb-gold-deep)" strokeWidth={2}/> Free reschedule up to 12h before
              </div>
              <div style={{display:"flex",alignItems:"flex-start",gap:8,marginBottom:8}}>
                <Icon name="check" size={12} color="var(--ihb-gold-deep)" strokeWidth={2}/> WhatsApp confirmation
              </div>
              <div style={{display:"flex",alignItems:"flex-start",gap:8}}>
                <Icon name="check" size={12} color="var(--ihb-gold-deep)" strokeWidth={2}/> Pay at the salon
              </div>
            </div>
          </div>
        </div>
      </div>

      {related.length>0 && (
        <div style={{background:"var(--ihb-cream)",padding:"72px 32px"}}>
          <div style={{maxWidth:1280,margin:"0 auto"}}>
            <h2 style={{fontFamily:"var(--font-serif)",fontSize:28,fontWeight:500,color:"var(--ihb-charcoal)",marginBottom:24}}>You may also like</h2>
            <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:24}}>
              {related.map(r => <ServiceCard key={r.id} s={r} onOpen={s=>onNav("service:"+s.id)} onBook={onBook} onAddCart={onAddCart} inCart={cart.some(c=>c.id===r.id)} lang={lang}/>)}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

// === Gallery (with before/after slider) ===
const BeforeAfter = ({ pair }) => {
  const [pos, setPos] = React.useState(50);
  const ref = React.useRef(null);
  const drag = (e) => {
    const r = ref.current.getBoundingClientRect();
    const x = (e.touches?e.touches[0].clientX:e.clientX) - r.left;
    setPos(Math.max(0, Math.min(100, (x/r.width)*100)));
  };
  return (
    <div ref={ref} onMouseMove={e=>e.buttons===1 && drag(e)} onTouchMove={drag} onClick={drag} style={{position:"relative",aspectRatio:"4/3",overflow:"hidden",borderRadius:6,cursor:"ew-resize",userSelect:"none"}}>
      <img src={pair.after} style={{position:"absolute",inset:0,width:"100%",height:"100%",objectFit:"cover"}}/>
      <div style={{position:"absolute",top:0,bottom:0,left:0,width:`${pos}%`,overflow:"hidden"}}>
        <img src={pair.before} style={{width:`${100/(pos/100)}%`,maxWidth:"none",height:"100%",objectFit:"cover",position:"absolute",left:0,top:0}}/>
      </div>
      <div style={{position:"absolute",top:0,bottom:0,left:`${pos}%`,width:2,background:"#fff",boxShadow:"0 0 12px rgba(0,0,0,0.4)"}}>
        <div style={{position:"absolute",top:"50%",left:"50%",transform:"translate(-50%,-50%)",width:40,height:40,borderRadius:"50%",background:"#fff",display:"flex",alignItems:"center",justifyContent:"center",boxShadow:"0 2px 8px rgba(0,0,0,0.3)"}}>
          <Icon name="chevronLeft" size={14} color="var(--ihb-charcoal)"/>
          <Icon name="chevronRight" size={14} color="var(--ihb-charcoal)"/>
        </div>
      </div>
      <span style={{position:"absolute",top:14,left:14,background:"rgba(0,0,0,0.6)",color:"#fff",padding:"4px 10px",borderRadius:999,fontSize:10,letterSpacing:".18em",textTransform:"uppercase"}}>Before</span>
      <span style={{position:"absolute",top:14,right:14,background:"var(--ihb-gold)",color:"var(--ihb-black)",padding:"4px 10px",borderRadius:999,fontSize:10,letterSpacing:".18em",textTransform:"uppercase",fontWeight:700}}>After</span>
    </div>
  );
};

const GalleryPage = ({ lang }) => {
  const [filter, setFilter] = React.useState("All");
  const [light, setLight] = React.useState(null);
  const cats = ["All", ...new Set(GALLERY.map(g=>g.cat))];
  const visible = filter==="All" ? GALLERY : GALLERY.filter(g=>g.cat===filter);
  return (
    <section data-screen-label="Gallery" style={{padding:"140px 32px 96px",background:"var(--ihb-bone)",minHeight:"100vh"}}>
      <div style={{maxWidth:1280,margin:"0 auto"}}>
        <div style={{textAlign:"center",marginBottom:48}}>
          <span className="ihb-eyebrow">Portfolio</span>
          <h1 style={{fontFamily:"var(--font-serif)",fontSize:"clamp(36px,5vw,60px)",fontWeight:500,margin:"14px 0 12px",color:"var(--ihb-charcoal)"}}>
            From the <span style={{fontFamily:"var(--font-serif-2)",fontStyle:"italic",color:"var(--ihb-gold-deep)"}}>chair.</span>
          </h1>
          <p style={{color:"var(--fg-2)",fontSize:16,maxWidth:520,margin:"0 auto"}}>Real work, finished by our team. Drag the slider on the transformations.</p>
        </div>

        <h2 style={{fontFamily:"var(--font-serif)",fontSize:24,fontWeight:500,color:"var(--ihb-charcoal)",margin:"0 0 24px"}}>Transformations</h2>
        <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:24,marginBottom:64}}>
          {BEFORE_AFTER.map(p => (
            <div key={p.t}>
              <BeforeAfter pair={p}/>
              <div style={{marginTop:12}}>
                <div style={{fontFamily:"var(--font-serif)",fontSize:16,fontWeight:600,color:"var(--ihb-charcoal)"}}>{p.t}</div>
                <div style={{fontSize:11,color:"var(--ihb-gold-deep)",marginTop:3}}>by {p.artist}</div>
              </div>
            </div>
          ))}
        </div>

        <h2 style={{fontFamily:"var(--font-serif)",fontSize:24,fontWeight:500,color:"var(--ihb-charcoal)",margin:"0 0 18px"}}>All work</h2>
        <div style={{display:"flex",gap:6,marginBottom:24,flexWrap:"wrap"}}>
          {cats.map(c => <button key={c} onClick={()=>setFilter(c)} style={chipStyle(filter===c, true)}>{c}</button>)}
        </div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:14}}>
          {visible.map(g => (
            <div key={g.id} onClick={()=>setLight(g)} style={{position:"relative",aspectRatio:"4/5",overflow:"hidden",borderRadius:4,cursor:"pointer"}}>
              <img src={g.img} alt={g.t} style={{width:"100%",height:"100%",objectFit:"cover"}}/>
              <div style={{position:"absolute",inset:0,background:"linear-gradient(180deg, transparent 60%, rgba(0,0,0,0.7))"}}/>
              <div style={{position:"absolute",bottom:14,left:16,right:16,color:"#fff"}}>
                <div style={{fontFamily:"var(--font-serif)",fontSize:18,fontWeight:600}}>{g.t}</div>
                <div style={{fontSize:10,opacity:.85,letterSpacing:".18em",textTransform:"uppercase",marginTop:4}}>{g.cat} · {g.artist}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
      {light && (
        <div onClick={()=>setLight(null)} style={{position:"fixed",inset:0,background:"rgba(11,11,12,0.94)",zIndex:200,display:"flex",alignItems:"center",justifyContent:"center",padding:40}}>
          <button onClick={()=>setLight(null)} style={{position:"absolute",top:24,right:24,width:44,height:44,borderRadius:"50%",background:"rgba(255,255,255,0.1)",border:"none",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center"}}><Icon name="x" size={20} color="#fff"/></button>
          <div style={{maxWidth:900,maxHeight:"85vh"}}>
            <img src={light.img} style={{maxWidth:"100%",maxHeight:"75vh",objectFit:"contain"}}/>
            <div style={{textAlign:"center",marginTop:18,color:"#fff"}}>
              <div style={{fontFamily:"var(--font-serif)",fontSize:22}}>{light.t}</div>
              <div style={{fontSize:11,opacity:.7,letterSpacing:".18em",textTransform:"uppercase",marginTop:4}}>{light.cat} · {light.artist}</div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

// === About / Stylists ===
const AboutPage = ({ onNav }) => (
  <section data-screen-label="About" style={{padding:"140px 0 0",background:"var(--ihb-cream-soft)",minHeight:"100vh"}}>
    <div style={{maxWidth:1080,margin:"0 auto",padding:"0 32px",textAlign:"center"}}>
      <span className="ihb-eyebrow">Our story</span>
      <h1 style={{fontFamily:"var(--font-serif)",fontSize:"clamp(40px,6vw,72px)",fontWeight:500,margin:"14px 0 24px",color:"var(--ihb-charcoal)",lineHeight:1.1}}>
        Twelve years of <span style={{fontFamily:"var(--font-serif-2)",fontStyle:"italic",color:"var(--ihb-gold-deep)"}}>quiet care.</span>
      </h1>
      <p style={{fontFamily:"var(--font-serif-2)",fontStyle:"italic",fontSize:22,lineHeight:1.6,color:"var(--fg-1)",maxWidth:780,margin:"0 auto"}}>
        We opened in 2014 above a tea shop on Lower Plate, with one mirror and a borrowed hairdryer. Today we are six master barbers, a groom specialist, and a team of skin and grooming specialists — but the way we work hasn't changed. Slowly, hand-finished, with the door closed.
      </p>
    </div>

    <div style={{padding:"64px 32px",maxWidth:1280,margin:"0 auto"}}>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:18,marginBottom:96}}>
        {[PHOTOS.interior1, PHOTOS.interior2].map((src,i) => (
          <div key={i} style={{aspectRatio:"4/3",overflow:"hidden",borderRadius:4}}>
            <img src={src} style={{width:"100%",height:"100%",objectFit:"cover"}}/>
          </div>
        ))}
      </div>

      <div style={{textAlign:"center",marginBottom:48}}>
        <span className="ihb-eyebrow">The artists</span>
        <h2 style={{fontFamily:"var(--font-serif)",fontSize:"clamp(28px,4vw,44px)",fontWeight:500,margin:"14px 0 14px",color:"var(--ihb-charcoal)"}}>
          Six pairs of <span style={{fontFamily:"var(--font-serif-2)",fontStyle:"italic",color:"var(--ihb-gold-deep)"}}>steady hands.</span>
        </h2>
      </div>

      <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:32}}>
        {STYLISTS.map(st => (
          <div key={st.id} style={{background:"#fff",borderRadius:8,overflow:"hidden",boxShadow:"var(--shadow-sm)"}}>
            <div style={{aspectRatio:"3/4",overflow:"hidden",background:"#eee"}}>
              <img src={st.img} alt={st.name} style={{width:"100%",height:"100%",objectFit:"cover"}}/>
            </div>
            <div style={{padding:24}}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:6}}>
                <div>
                  <div style={{fontFamily:"var(--font-serif)",fontSize:20,fontWeight:600,color:"var(--ihb-charcoal)"}}>{st.name}</div>
                  <div style={{fontSize:12,color:"var(--ihb-gold-deep)",letterSpacing:".06em",marginTop:2}}>{st.role}</div>
                </div>
                <div style={{display:"flex",alignItems:"center",gap:4,fontSize:12,color:"var(--fg-2)"}}>
                  <Icon name="star" size={12} color="var(--ihb-gold)"/> {st.rating}
                </div>
              </div>
              <p style={{fontSize:13,lineHeight:1.6,color:"var(--fg-2)",margin:"12px 0 14px"}}>{st.bio}</p>
              <div style={{display:"flex",flexWrap:"wrap",gap:6,marginBottom:16}}>
                {st.specialties.map(sp => <span key={sp} style={{fontSize:10,padding:"4px 10px",background:"var(--ihb-cream)",color:"var(--ihb-charcoal)",borderRadius:999,letterSpacing:".06em"}}>{sp}</span>)}
              </div>
              <button onClick={()=>onNav("booking")} style={{
                width:"100%",padding:"11px",background:"transparent",color:"var(--ihb-charcoal)",
                border:"1px solid var(--ihb-charcoal)",fontSize:11,fontWeight:600,letterSpacing:".14em",textTransform:"uppercase",cursor:"pointer",fontFamily:"var(--font-sans)"
              }}>Book with {st.name.split(" ")[0]}</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

// === Reviews Page ===
const ReviewsPage = () => {
  const [filter, setFilter] = React.useState("All");
  const [stylistF, setStylistF] = React.useState("All");
  const [minR, setMinR] = React.useState(0);
  const services = ["All", ...new Set(REVIEWS.map(r=>r.service))];
  const stylists = ["All", ...new Set(REVIEWS.map(r=>r.stylist))];
  let visible = REVIEWS;
  if (filter !== "All") visible = visible.filter(r=>r.service===filter);
  if (stylistF !== "All") visible = visible.filter(r=>r.stylist===stylistF);
  if (minR > 0) visible = visible.filter(r=>r.rating >= minR);
  const avg = (REVIEWS.reduce((a,b)=>a+b.rating,0)/REVIEWS.length).toFixed(1);

  return (
    <section data-screen-label="Reviews" style={{padding:"140px 32px 96px",background:"var(--ihb-cream-soft)",minHeight:"100vh"}}>
      <div style={{maxWidth:1080,margin:"0 auto"}}>
        <div style={{textAlign:"center",marginBottom:48}}>
          <span className="ihb-eyebrow">Reviews</span>
          <h1 style={{fontFamily:"var(--font-serif)",fontSize:"clamp(36px,5vw,60px)",fontWeight:500,margin:"14px 0 24px",color:"var(--ihb-charcoal)"}}>
            Words from <span style={{fontFamily:"var(--font-serif-2)",fontStyle:"italic",color:"var(--ihb-gold-deep)"}}>the chair.</span>
          </h1>
          <div style={{display:"inline-flex",alignItems:"center",gap:24,padding:"20px 40px",background:"#fff",borderRadius:6,boxShadow:"var(--shadow-sm)"}}>
            <div><div style={{fontFamily:"var(--font-serif)",fontSize:48,fontWeight:600,color:"var(--ihb-gold-deep)",lineHeight:1}}>{avg}</div><div style={{fontSize:11,color:"var(--fg-3)",letterSpacing:".14em",textTransform:"uppercase",marginTop:4}}>Average</div></div>
            <div style={{height:50,width:1,background:"var(--border)"}}/>
            <div><div style={{display:"flex",gap:2,marginBottom:6}}>{[1,2,3,4,5].map(i=><Icon key={i} name="star" size={20} color="var(--ihb-gold)"/>)}</div><div style={{fontSize:12,color:"var(--fg-2)"}}>{REVIEWS.length} verified reviews</div></div>
          </div>
        </div>

        <div style={{background:"#fff",padding:"18px 22px",borderRadius:8,boxShadow:"var(--shadow-xs)",marginBottom:32,display:"flex",gap:14,alignItems:"center",flexWrap:"wrap"}}>
          <select value={filter} onChange={e=>setFilter(e.target.value)} style={{padding:"10px 14px",border:"1px solid var(--border)",borderRadius:4,fontSize:12,fontFamily:"var(--font-sans)",background:"#fff"}}>
            {services.map(s=><option key={s}>{s}</option>)}
          </select>
          <select value={stylistF} onChange={e=>setStylistF(e.target.value)} style={{padding:"10px 14px",border:"1px solid var(--border)",borderRadius:4,fontSize:12,fontFamily:"var(--font-sans)",background:"#fff"}}>
            {stylists.map(s=><option key={s}>{s}</option>)}
          </select>
          <div style={{display:"flex",gap:6,alignItems:"center"}}>
            <span style={{fontSize:11,color:"var(--fg-2)",letterSpacing:".06em"}}>Min:</span>
            {[0,4,5].map(n => <button key={n} onClick={()=>setMinR(n)} style={chipStyle(minR===n, true)}>{n===0?"Any":`${n}★+`}</button>)}
          </div>
          <span style={{marginLeft:"auto",fontSize:11,color:"var(--fg-3)"}}>{visible.length} reviews</span>
        </div>

        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:18}}>
          {visible.map(r => (
            <div key={r.name+r.date} style={{background:"#fff",padding:24,borderRadius:6,boxShadow:"var(--shadow-xs)"}}>
              <div style={{display:"flex",alignItems:"center",gap:12,marginBottom:14}}>
                <img src={r.img} width="44" height="44" style={{borderRadius:"50%",objectFit:"cover"}}/>
                <div style={{flex:1}}>
                  <div style={{fontWeight:600,fontSize:14,color:"var(--ihb-charcoal)"}}>{r.name}</div>
                  <div style={{fontSize:11,color:"var(--fg-3)"}}>{r.service} · {r.date}</div>
                </div>
                <div style={{display:"flex",gap:1}}>{[...Array(5)].map((_,i)=><Icon key={i} name="star" size={12} color={i<r.rating?"var(--ihb-gold)":"var(--border-strong)"}/>)}</div>
              </div>
              <p style={{fontFamily:"var(--font-serif-2)",fontStyle:"italic",fontSize:15,lineHeight:1.6,color:"var(--ihb-charcoal)",margin:"0 0 10px"}}>"{r.text}"</p>
              <div style={{fontSize:10,color:"var(--ihb-gold-deep)",letterSpacing:".18em",textTransform:"uppercase"}}>Stylist · {r.stylist}</div>
            </div>
          ))}
        </div>
        {visible.length===0 && <div style={{textAlign:"center",padding:60,fontFamily:"var(--font-serif-2)",fontStyle:"italic",fontSize:20,color:"var(--fg-3)"}}>No reviews match your filters.</div>}
      </div>
    </section>
  );
};

// === Contact + Map ===
const ContactPage = () => (
  <section data-screen-label="Contact" style={{padding:"140px 32px 96px",background:"var(--ihb-cream-soft)",minHeight:"100vh"}}>
    <div style={{maxWidth:1280,margin:"0 auto"}}>
      <div style={{textAlign:"center",marginBottom:56}}>
        <span className="ihb-eyebrow">Visit & contact</span>
        <h1 style={{fontFamily:"var(--font-serif)",fontSize:"clamp(36px,5vw,60px)",fontWeight:500,margin:"14px 0 12px",color:"var(--ihb-charcoal)"}}>
          We're <span style={{fontFamily:"var(--font-serif-2)",fontStyle:"italic",color:"var(--ihb-gold-deep)"}}>here.</span>
        </h1>
        <p style={{color:"var(--fg-2)",fontSize:16,maxWidth:520,margin:"0 auto"}}>Lower Plate, near AJK Bank — Muzaffarabad. Drop in, call, or WhatsApp.</p>
      </div>

      <div style={{display:"grid",gridTemplateColumns:"1.4fr 1fr",gap:28,marginBottom:48}}>
        <div style={{background:"#fff",borderRadius:8,overflow:"hidden",boxShadow:"var(--shadow-sm)",position:"relative",minHeight:480}}>
          <iframe
            src="https://www.openstreetmap.org/export/embed.html?bbox=73.45,34.35,73.50,34.39&layer=mapnik&marker=34.3700,73.4711"
            style={{width:"100%",height:"100%",border:0,minHeight:480,filter:"saturate(0.85)"}}
            loading="lazy"
            title="Map"
          />
          <div style={{position:"absolute",bottom:20,left:20,right:20,padding:"18px 22px",background:"rgba(255,255,255,0.96)",backdropFilter:"blur(8px)",borderRadius:6,display:"flex",alignItems:"center",gap:14,boxShadow:"var(--shadow-md)"}}>
            <div style={{width:44,height:44,borderRadius:"50%",background:"var(--ihb-black)",display:"flex",alignItems:"center",justifyContent:"center"}}>
              <Icon name="mapPin" size={18} color="var(--ihb-gold)"/>
            </div>
            <div style={{flex:1}}>
              <div style={{fontFamily:"var(--font-serif)",fontSize:16,fontWeight:600,color:"var(--ihb-charcoal)"}}>International Hair Beauty Parlor</div>
              <div style={{fontSize:12,color:"var(--fg-2)"}}>Lower Plate, Near AJK Bank, Muzaffarabad 13100</div>
            </div>
            <a href="https://www.google.com/maps/dir/?api=1&destination=34.3700,73.4711" target="_blank" style={{padding:"10px 16px",background:"var(--ihb-black)",color:"var(--ihb-cream)",fontSize:11,fontWeight:600,letterSpacing:".14em",textTransform:"uppercase",textDecoration:"none",borderRadius:4}}>Directions</a>
          </div>
        </div>
        <div style={{display:"flex",flexDirection:"column",gap:14}}>
          {[
            {i:"phone",t:"Phone",v:"+92 343 5189171",href:"tel:+923435189171"},
            {i:"messageCircle",t:"WhatsApp",v:"Reply within minutes",href:"https://wa.me/923435189171"},
            {i:"clock",t:"Hours",v:"Mon–Sat · 10am – 9pm\nSunday by appointment"},
            {i:"mapPin",t:"Address",v:"Lower Plate, Near AJK Bank\nMuzaffarabad, AJK 13100"},
          ].map(c => (
            <a key={c.t} href={c.href} target="_blank" style={{textDecoration:"none",display:"flex",alignItems:"flex-start",gap:14,padding:"22px 24px",background:"#fff",borderRadius:6,boxShadow:"var(--shadow-xs)"}}>
              <div style={{width:40,height:40,borderRadius:"50%",border:"1px solid var(--border-gold)",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
                <Icon name={c.i} size={16} color="var(--ihb-gold-deep)"/>
              </div>
              <div>
                <div style={{fontSize:11,color:"var(--ihb-gold-deep)",letterSpacing:".18em",textTransform:"uppercase",marginBottom:4}}>{c.t}</div>
                <div style={{fontSize:14,color:"var(--ihb-charcoal)",whiteSpace:"pre-line",lineHeight:1.5}}>{c.v}</div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </div>
  </section>
);

Object.assign(window, { ServicesPage, ServiceDetail, GalleryPage, AboutPage, ReviewsPage, ContactPage, BeforeAfter });
