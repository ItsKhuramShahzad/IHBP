// Hero — full-bleed editorial, cream/black with gold accent
const Hero = ({ onBook }) => (
  <section style={{
    position:"relative", minHeight:680, display:"flex", alignItems:"center",
    background:"linear-gradient(135deg, #1A1718 0%, #0B0B0C 60%, #2A2526 100%)",
    overflow:"hidden", paddingTop:72
  }}>
    {/* decorative imagery placeholder — soft radial of cream tones */}
    <div style={{
      position:"absolute", right:"-10%", top:"10%", width:720, height:720,
      borderRadius:"50%",
      background:"radial-gradient(circle, rgba(201,169,106,0.18) 0%, rgba(201,169,106,0.04) 40%, transparent 70%)",
      filter:"blur(40px)"
    }}/>
    <div style={{
      position:"absolute", left:"-15%", bottom:"-20%", width:600, height:600,
      borderRadius:"50%",
      background:"radial-gradient(circle, rgba(242,207,208,0.10) 0%, transparent 60%)",
      filter:"blur(60px)"
    }}/>
    <div style={{position:"relative", zIndex:2, width:"100%", maxWidth:1280, margin:"0 auto", padding:"80px 48px", display:"grid", gridTemplateColumns:"1.3fr 1fr", gap:64, alignItems:"center"}}>
      <div>
        <div style={{display:"flex",alignItems:"center",gap:14,marginBottom:24}}>
          <span style={{height:1,width:48,background:"var(--ihb-gold)"}}/>
          <span className="ihb-eyebrow" style={{color:"var(--ihb-gold)"}}>Est. Muzaffarabad · Ladies &amp; Gents</span>
        </div>
        <h1 style={{
          fontFamily:"var(--font-display)", fontSize:"clamp(56px, 7vw, 92px)",
          fontWeight:400, lineHeight:1.02, color:"var(--ihb-cream)",
          margin:"0 0 24px", letterSpacing:"-0.01em"
        }}>
          Hair, beauty<br/>
          <span style={{fontFamily:"var(--font-serif-2)",fontStyle:"italic",color:"var(--ihb-gold-soft)",fontSize:"0.85em"}}>&amp;</span> grooming,<br/>
          crafted by hand.
        </h1>
        <p style={{
          fontFamily:"var(--font-sans)", fontSize:17, lineHeight:1.7,
          color:"var(--fg-on-dark-2)", maxWidth:520, marginBottom:40
        }}>
          A premium parlor for ladies and gents — bridal, party,
          and everyday care, by appointment, near AJK Bank, Lower Plate.
        </p>
        <div style={{display:"flex",gap:14}}>
          <button onClick={onBook} style={{
            background:"var(--ihb-gold)",color:"var(--ihb-black)",border:"none",
            padding:"18px 32px",fontSize:13,fontWeight:600,letterSpacing:".14em",
            textTransform:"uppercase",cursor:"pointer",fontFamily:"var(--font-sans)",
            display:"flex",alignItems:"center",gap:10
          }}>
            Book Appointment <Icon name="arrowRight" size={16}/>
          </button>
          <button style={{
            background:"transparent",color:"var(--ihb-cream)",
            border:"1px solid rgba(232,213,168,0.4)",
            padding:"18px 32px",fontSize:13,fontWeight:600,letterSpacing:".14em",
            textTransform:"uppercase",cursor:"pointer",fontFamily:"var(--font-sans)"
          }}>View Services</button>
        </div>
        <div style={{display:"flex",gap:48,marginTop:64,paddingTop:32,borderTop:"1px solid rgba(232,213,168,0.18)"}}>
          {[["12+","Years of care"],["8000+","Happy clients"],["6","Bridal artists"]].map(([n,l])=>(
            <div key={l}>
              <div style={{fontFamily:"var(--font-serif)",fontSize:32,color:"var(--ihb-gold)",fontWeight:500}}>{n}</div>
              <div style={{fontSize:11,color:"var(--fg-on-dark-2)",letterSpacing:".18em",textTransform:"uppercase",marginTop:4}}>{l}</div>
            </div>
          ))}
        </div>
      </div>
      {/* hero portrait card */}
      <div style={{position:"relative",aspectRatio:"3/4",borderRadius:2,overflow:"hidden",
        background:"linear-gradient(160deg, #C9848A 0%, #F2CFD0 35%, #E8D5A8 70%, #C9A96A 100%)",
        boxShadow:"0 30px 80px rgba(0,0,0,0.5)"}}>
        <div style={{position:"absolute",inset:0,background:"linear-gradient(180deg, transparent 50%, rgba(11,11,12,0.6) 100%)"}}/>
        <div style={{position:"absolute",inset:24,border:"1px solid rgba(255,255,255,0.4)"}}/>
        <div style={{position:"absolute",bottom:32,left:32,right:32,color:"#fff"}}>
          <span style={{fontSize:11,letterSpacing:".22em",textTransform:"uppercase",opacity:.85}}>Now Booking</span>
          <div style={{fontFamily:"var(--font-serif-2)",fontStyle:"italic",fontSize:28,marginTop:8,lineHeight:1.2}}>Wedding Season<br/>Bridal Packages</div>
        </div>
        <div style={{position:"absolute",top:24,right:24,width:48,height:48,borderRadius:"50%",border:"1px solid rgba(255,255,255,0.5)",display:"flex",alignItems:"center",justifyContent:"center"}}>
          <Icon name="sparkles" size={20} color="#fff"/>
        </div>
      </div>
    </div>
  </section>
);
window.Hero = Hero;
