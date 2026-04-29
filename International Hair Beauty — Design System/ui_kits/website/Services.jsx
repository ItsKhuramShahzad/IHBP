// Service categories section + service cards
const ServicesSection = ({ onBook }) => {
  const cats = [
    { tag:"LADIES", color:"var(--ihb-pink-deep)", bg:"linear-gradient(135deg,#FAE6E6,#F2CFD0)", services:[
      {n:"Bridal Makeup",d:"Camera-ready glamour, finished by hand. Includes draping & touch-up kit.",p:"25,000",dur:"3 hr"},
      {n:"Hair Coloring",d:"Global, highlights, balayage. Premium colors with bond protection.",p:"6,500",dur:"2 hr"},
      {n:"Keratin Treatment",d:"Smoothing treatment for frizz-free, salon-finish hair.",p:"12,000",dur:"3 hr"},
      {n:"Facial Glow",d:"Deep cleanse, exfoliation, and a hand-blended brightening mask.",p:"3,500",dur:"75 min"},
    ]},
    { tag:"GENTS", color:"var(--ihb-charcoal)", bg:"linear-gradient(135deg,#2A2526,#1A1718)", services:[
      {n:"Signature Haircut",d:"Consultation, scissor cut, and a hot-towel finish.",p:"800",dur:"45 min"},
      {n:"Beard Styling",d:"Line-up, trim, and a beard-oil hand massage.",p:"600",dur:"30 min"},
      {n:"Grooming Package",d:"Haircut, beard styling, head massage, and deep-clean facial.",p:"3,500",dur:"90 min"},
      {n:"Head Massage",d:"Relaxing oil massage with neck and shoulder release.",p:"1,200",dur:"30 min"},
    ]},
  ];
  return (
    <section style={{padding:"96px 48px",background:"var(--ihb-cream-soft)"}}>
      <div style={{maxWidth:1280,margin:"0 auto"}}>
        <div style={{textAlign:"center",marginBottom:64}}>
          <div className="ihb-eyebrow" style={{marginBottom:14}}>Our Services</div>
          <h2 className="ihb-h1" style={{margin:"0 0 16px"}}>Crafted for ladies &amp; gents</h2>
          <p className="ihb-body" style={{maxWidth:560,margin:"0 auto",color:"var(--fg-2)"}}>
            From everyday haircuts to bridal showpieces — every appointment is private, hygienic, and finished to your taste.
          </p>
        </div>
        {cats.map((c,ci)=>(
          <div key={c.tag} style={{marginBottom:64}}>
            <div style={{display:"flex",alignItems:"center",gap:16,marginBottom:32}}>
              <span style={{
                background:c.tag==="LADIES"?"var(--ihb-pink)":"var(--ihb-charcoal)",
                color:c.tag==="LADIES"?"var(--ihb-charcoal)":"var(--ihb-cream)",
                padding:"6px 16px",borderRadius:999,fontSize:11,fontWeight:600,
                letterSpacing:".18em"
              }}>{c.tag}</span>
              <h3 className="ihb-h2" style={{margin:0}}>
                {c.tag==="LADIES"?"Ladies":"Gents"} <span style={{fontFamily:"var(--font-serif-2)",fontStyle:"italic",color:"var(--ihb-gold-deep)"}}>services</span>
              </h3>
              <span style={{flex:1,height:1,background:"var(--border-gold)"}}/>
              <a className="ihb-button-text" style={{color:"var(--ihb-gold-deep)",cursor:"pointer",borderBottom:"1px solid var(--ihb-gold-deep)",paddingBottom:2,fontSize:11}}>View All →</a>
            </div>
            <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:18}}>
              {c.services.map(s=>(
                <ServiceCard key={s.n} {...s} bg={c.bg} tag={c.tag} onBook={onBook}/>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

const ServiceCard = ({ n, d, p, dur, bg, tag, onBook }) => {
  const [hover, setHover] = React.useState(false);
  return (
    <div onMouseEnter={()=>setHover(true)} onMouseLeave={()=>setHover(false)} style={{
      background:"#fff",borderRadius:8,overflow:"hidden",
      boxShadow: hover?"var(--shadow-md)":"var(--shadow-sm)",
      transform: hover?"translateY(-6px)":"translateY(0)",
      transition:"all .3s var(--ease-out)", cursor:"pointer"
    }}>
      <div style={{height:160,background:bg,position:"relative",display:"flex",alignItems:"flex-end",padding:14}}>
        <span style={{
          background:"rgba(255,255,255,.95)",padding:"4px 12px",borderRadius:999,
          fontSize:10,fontWeight:600,letterSpacing:".18em",color:"var(--ihb-charcoal)"
        }}>{tag}</span>
        <div style={{position:"absolute",top:14,right:14,width:36,height:36,borderRadius:"50%",background:"rgba(255,255,255,.9)",display:"flex",alignItems:"center",justifyContent:"center"}}>
          <Icon name="sparkles" size={16} color="var(--ihb-gold-deep)"/>
        </div>
      </div>
      <div style={{padding:"18px 20px"}}>
        <h4 style={{fontFamily:"var(--font-serif)",fontSize:18,fontWeight:600,margin:"0 0 6px",color:"var(--ihb-charcoal)"}}>{n}</h4>
        <p style={{fontSize:13,color:"var(--fg-2)",lineHeight:1.55,margin:"0 0 16px",minHeight:42}}>{d}</p>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",paddingTop:14,borderTop:"1px solid var(--border)"}}>
          <div>
            <div style={{fontFamily:"var(--font-serif)",fontWeight:600,fontSize:18,color:"var(--ihb-gold-deep)"}}>PKR {p}</div>
            <div style={{fontSize:10,color:"var(--fg-3)",letterSpacing:".14em",textTransform:"uppercase",marginTop:2}}><Icon name="clock" size={10}/> {dur}</div>
          </div>
          <button onClick={onBook} style={{
            background:hover?"var(--ihb-black)":"transparent",
            color:hover?"var(--ihb-cream)":"var(--ihb-charcoal)",
            border:"1px solid var(--ihb-charcoal)",
            padding:"8px 14px",fontSize:11,fontWeight:600,letterSpacing:".12em",
            textTransform:"uppercase",cursor:"pointer",fontFamily:"var(--font-sans)",
            transition:"all .22s var(--ease-out)"
          }}>Book Now</button>
        </div>
      </div>
    </div>
  );
};
window.ServicesSection = ServicesSection;
