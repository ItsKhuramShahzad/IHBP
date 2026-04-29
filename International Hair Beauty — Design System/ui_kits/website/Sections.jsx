// Service preview, offers, testimonials, gallery, footer sections
const ServiceCard = ({ tag, tagColor, title, desc, price, dur }) => (
  <div className="service-card" style={{
    background:"#fff", borderRadius:8, overflow:"hidden",
    boxShadow:"var(--shadow-sm)", transition:"all .25s var(--ease-out)",
    cursor:"pointer"
  }}>
    <div style={{
      height:200, position:"relative",
      background: tagColor === "ladies"
        ? "linear-gradient(135deg, #FAE6E6, #F2CFD0 60%, #C9848A)"
        : tagColor === "gents"
        ? "linear-gradient(135deg, #2A2526, #1A1718 60%, #0B0B0C)"
        : "linear-gradient(135deg, #FBF7EF, #E8D5A8 60%, #C9A96A)"
    }}>
      <span style={{
        position:"absolute", top:14, left:14, padding:"6px 12px",
        borderRadius:999, fontSize:10, fontWeight:600, textTransform:"uppercase",
        letterSpacing:".16em",
        background: tagColor==="gents" ? "var(--ihb-gold)" : "rgba(255,255,255,0.95)",
        color: tagColor==="gents" ? "var(--ihb-black)" : "var(--ihb-charcoal)"
      }}>{tag}</span>
      <div style={{position:"absolute",bottom:0,left:0,right:0,height:80,background:"linear-gradient(180deg, transparent, rgba(0,0,0,0.35))"}}/>
    </div>
    <div style={{padding:"22px 24px"}}>
      <h3 style={{fontFamily:"var(--font-serif)",fontSize:22,fontWeight:600,margin:"0 0 8px",color:"var(--ihb-charcoal)"}}>{title}</h3>
      <p style={{fontSize:14,lineHeight:1.6,color:"var(--fg-2)",margin:"0 0 18px",minHeight:44}}>{desc}</p>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",paddingTop:14,borderTop:"1px solid var(--border)"}}>
        <div>
          <span style={{fontFamily:"var(--font-serif)",fontSize:20,fontWeight:600,color:"var(--ihb-gold-deep)"}}>{price}</span>
          <span style={{fontSize:12,color:"var(--fg-3)",marginLeft:10,display:"inline-flex",alignItems:"center",gap:4}}>
            <Icon name="clock" size={12}/> {dur}
          </span>
        </div>
        <button style={{
          background:"transparent",border:"none",color:"var(--ihb-charcoal)",
          fontSize:11,fontWeight:600,letterSpacing:".14em",textTransform:"uppercase",
          cursor:"pointer",display:"flex",alignItems:"center",gap:6,fontFamily:"var(--font-sans)"
        }}>Book <Icon name="arrowRight" size={12}/></button>
      </div>
    </div>
  </div>
);

const ServicesSection = () => (
  <section style={{padding:"96px 48px",background:"var(--ihb-cream-soft)"}}>
    <div style={{maxWidth:1280,margin:"0 auto"}}>
      <div style={{textAlign:"center",marginBottom:56}}>
        <span className="ihb-eyebrow">Featured Services</span>
        <h2 style={{fontFamily:"var(--font-serif)",fontSize:"clamp(32px,4vw,48px)",fontWeight:500,margin:"12px 0 12px",color:"var(--ihb-charcoal)",letterSpacing:"-0.01em"}}>
          For ladies, for gents, <span style={{fontFamily:"var(--font-serif-2)",fontStyle:"italic",color:"var(--ihb-gold-deep)"}}>for every occasion.</span>
        </h2>
        <img src="../../assets/divider-floral.svg" width="240" style={{margin:"20px auto 0",display:"block"}}/>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:28}}>
        <ServiceCard tag="Ladies" tagColor="ladies" title="Bridal Makeup" desc="Camera-ready glamour, finished by hand. Includes draping & touch-up kit." price="PKR 25,000" dur="3 hr"/>
        <ServiceCard tag="Gents" tagColor="gents" title="Grooming Package" desc="Haircut, beard styling, head massage, and a deep-clean facial." price="PKR 3,500" dur="90 min"/>
        <ServiceCard tag="Package" tagColor="package" title="Keratin Treatment" desc="Smoothing keratin therapy. Frizz-free, glossy hair for up to 4 months." price="PKR 12,500" dur="2.5 hr"/>
      </div>
    </div>
  </section>
);

const OffersStrip = () => (
  <section style={{padding:"80px 48px",background:"var(--ihb-black)",color:"var(--ihb-cream)",position:"relative",overflow:"hidden"}}>
    <div style={{maxWidth:1280,margin:"0 auto",display:"grid",gridTemplateColumns:"1fr 1.5fr",gap:64,alignItems:"center"}}>
      <div>
        <span className="ihb-eyebrow" style={{color:"var(--ihb-gold)"}}>Wedding Season Offers</span>
        <h2 style={{fontFamily:"var(--font-serif)",fontSize:"clamp(28px,3.5vw,42px)",fontWeight:500,margin:"14px 0 18px",color:"var(--ihb-cream)",lineHeight:1.15}}>
          Bridal &amp; party packages,<br/>
          <span style={{fontFamily:"var(--font-serif-2)",fontStyle:"italic",color:"var(--ihb-gold)"}}>limited dates.</span>
        </h2>
        <p style={{fontSize:15,lineHeight:1.7,color:"var(--fg-on-dark-2)",marginBottom:24,maxWidth:380}}>
          Curated combinations of our most-requested services, priced for the season.
        </p>
        <button style={{background:"var(--ihb-gold)",color:"var(--ihb-black)",border:"none",padding:"14px 26px",fontSize:12,fontWeight:600,letterSpacing:".14em",textTransform:"uppercase",cursor:"pointer",fontFamily:"var(--font-sans)"}}>View All Offers</button>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:18}}>
        {[
          {t:"Bridal Glow Package",old:"PKR 35,000",neu:"PKR 25,000",pct:"−28%",d:"Mehndi, Mayoun & Walima makeover"},
          {t:"Gents Grooming Combo",old:"PKR 4,500",neu:"PKR 2,999",pct:"−33%",d:"Cut + beard + facial + massage"},
          {t:"Facial + Mani-Pedi",old:"PKR 6,000",neu:"PKR 4,200",pct:"−30%",d:"Full glow & care, end-to-end"},
          {t:"Eid Special",old:"PKR 8,500",neu:"PKR 5,999",pct:"−29%",d:"Hair, makeup & nails, all in one"}
        ].map(o => (
          <div key={o.t} style={{background:"#1A1718",border:"1px solid rgba(201,169,106,0.25)",padding:"22px 24px",borderRadius:6}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:10}}>
              <span style={{fontFamily:"var(--font-serif)",fontSize:18,color:"var(--ihb-cream)",fontWeight:500,maxWidth:180}}>{o.t}</span>
              <span style={{fontSize:11,padding:"4px 8px",background:"var(--ihb-gold)",color:"var(--ihb-black)",fontWeight:700,letterSpacing:".08em"}}>{o.pct}</span>
            </div>
            <p style={{fontSize:12,color:"var(--fg-on-dark-2)",margin:"0 0 12px",lineHeight:1.5}}>{o.d}</p>
            <div style={{display:"flex",alignItems:"baseline",gap:10}}>
              <span style={{textDecoration:"line-through",color:"var(--fg-3)",fontSize:13}}>{o.old}</span>
              <span style={{fontFamily:"var(--font-serif)",fontSize:20,color:"var(--ihb-gold)",fontWeight:600}}>{o.neu}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const Testimonials = () => (
  <section style={{padding:"96px 48px",background:"var(--ihb-cream)"}}>
    <div style={{maxWidth:1080,margin:"0 auto",textAlign:"center"}}>
      <span className="ihb-eyebrow">Words from our clients</span>
      <div style={{fontFamily:"var(--font-serif-2)",fontStyle:"italic",fontSize:36,lineHeight:1.4,color:"var(--ihb-charcoal)",margin:"24px auto 32px",maxWidth:840,fontWeight:400}}>
        "The hands here understand hair like a language. My wedding day couldn't have looked more like me."
      </div>
      <div style={{display:"flex",alignItems:"center",justifyContent:"center",gap:14}}>
        <div style={{width:48,height:48,borderRadius:"50%",background:"linear-gradient(135deg,#F2CFD0,#C9848A)"}}/>
        <div style={{textAlign:"left"}}>
          <div style={{fontWeight:600,color:"var(--ihb-charcoal)",fontSize:14}}>Saira A.</div>
          <div style={{fontSize:12,color:"var(--fg-3)"}}>Bridal Package · April 2026</div>
        </div>
        <div style={{display:"flex",gap:2,marginLeft:16}}>
          {[1,2,3,4,5].map(i=><Icon key={i} name="star" size={14} color="#C9A96A"/>)}
        </div>
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer style={{background:"var(--ihb-black)",color:"var(--fg-on-dark)",padding:"72px 48px 32px"}}>
    <div style={{maxWidth:1280,margin:"0 auto"}}>
      <div style={{display:"grid",gridTemplateColumns:"2fr 1fr 1fr 1fr",gap:48,paddingBottom:48,borderBottom:"1px solid var(--border-on-dark)"}}>
        <div>
          <img src="../../assets/logo-stacked.svg" width="180" style={{marginBottom:20,filter:"brightness(0) invert(1) sepia(1) saturate(2) hue-rotate(5deg)",opacity:.95}}/>
          <p style={{fontSize:13,lineHeight:1.7,color:"var(--fg-on-dark-2)",maxWidth:320}}>
            Premium hair, beauty &amp; grooming for ladies and gents. Near AJK Bank, Lower Plate, Muzaffarabad.
          </p>
          <div style={{display:"flex",gap:14,marginTop:20}}>
            {["instagram","facebook","messageCircle"].map(n=>(
              <div key={n} style={{width:36,height:36,borderRadius:"50%",border:"1px solid var(--border-on-dark)",display:"flex",alignItems:"center",justifyContent:"center"}}>
                <Icon name={n} size={14} color="var(--ihb-gold-soft)"/>
              </div>
            ))}
          </div>
        </div>
        {[
          ["Visit","Lower Plate","Near AJK Bank","Muzaffarabad, 13100"],
          ["Hours","Mon–Sat · 10am–9pm","Sunday by appointment"],
          ["Contact","+92 343 5189171","WhatsApp 24/7"]
        ].map(col => (
          <div key={col[0]}>
            <div className="ihb-eyebrow" style={{color:"var(--ihb-gold)",marginBottom:14}}>{col[0]}</div>
            {col.slice(1).map(line => <div key={line} style={{fontSize:13,color:"var(--fg-on-dark-2)",marginBottom:8,lineHeight:1.6}}>{line}</div>)}
          </div>
        ))}
      </div>
      <div style={{display:"flex",justifyContent:"space-between",paddingTop:24,fontSize:11,color:"var(--fg-3)",letterSpacing:".06em"}}>
        <span>© 2026 International Hair Beauty Parlor. All rights reserved.</span>
        <span>Crafted in Muzaffarabad</span>
      </div>
    </div>
  </footer>
);

const WhatsAppFAB = () => (
  <a href="https://wa.me/923435189171" target="_blank" style={{
    position:"fixed", bottom:24, right:24, width:56, height:56, borderRadius:"50%",
    background:"#25D366", display:"flex", alignItems:"center", justifyContent:"center",
    boxShadow:"0 12px 36px rgba(37,211,102,0.45)", zIndex:60, color:"#fff",
    textDecoration:"none", animation:"ihbPulse 5s ease-in-out infinite"
  }}>
    <Icon name="messageCircle" size={26} color="#fff"/>
  </a>
);

Object.assign(window, { ServiceCard, ServicesSection, OffersStrip, Testimonials, Footer, WhatsAppFAB });
