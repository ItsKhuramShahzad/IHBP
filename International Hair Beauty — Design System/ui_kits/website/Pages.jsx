// Booking form screen and Services page
const BookingForm = () => {
  const [step, setStep] = React.useState(1);
  const [data, setData] = React.useState({gender:"Ladies", service:"Bridal Makeup", date:"2026-05-12", time:"02:00 PM", name:"", phone:""});
  const set = (k,v) => setData(d => ({...d, [k]:v}));

  return (
    <section style={{padding:"160px 48px 96px",background:"var(--ihb-cream-soft)",minHeight:"100vh"}}>
      <div style={{maxWidth:760,margin:"0 auto"}}>
        <div style={{textAlign:"center",marginBottom:48}}>
          <span className="ihb-eyebrow">Reserve your seat</span>
          <h1 style={{fontFamily:"var(--font-serif)",fontSize:48,fontWeight:500,margin:"12px 0 8px",color:"var(--ihb-charcoal)"}}>
            Book your appointment
          </h1>
          <p style={{color:"var(--fg-2)",fontSize:15}}>Step {step} of 3 · Takes about 90 seconds</p>
        </div>

        {/* Progress */}
        <div style={{display:"flex",justifyContent:"center",gap:8,marginBottom:40}}>
          {[1,2,3].map(i => (
            <div key={i} style={{height:2,width:60,background: i<=step ? "var(--ihb-gold)" : "var(--border)"}}/>
          ))}
        </div>

        <div style={{background:"#fff",padding:48,borderRadius:8,boxShadow:"var(--shadow-sm)"}}>
          {step===1 && (
            <>
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:18,marginBottom:18}}>
                <Field label="Full name" value={data.name||"Ayesha Khan"} onChange={v=>set("name",v)}/>
                <Field label="Phone / WhatsApp" value={data.phone||"+92 343 5189171"} onChange={v=>set("phone",v)}/>
              </div>
              <div style={{marginBottom:24}}>
                <Label>Service for</Label>
                <div style={{display:"flex",gap:10}}>
                  {["Ladies","Gents","Other"].map(g=>(
                    <button key={g} onClick={()=>set("gender",g)} style={{
                      flex:1,padding:"14px",border:`1px solid ${data.gender===g?"var(--ihb-gold-deep)":"var(--border-strong)"}`,
                      background: data.gender===g ? "var(--ihb-cream)" : "#fff",
                      cursor:"pointer",fontFamily:"var(--font-sans)",fontSize:13,fontWeight:500,
                      color:"var(--ihb-charcoal)", borderRadius:4,
                      boxShadow: data.gender===g ? "0 0 0 3px rgba(201,169,106,0.15)" : "none"
                    }}>{g}</button>
                  ))}
                </div>
              </div>
              <Btn onClick={()=>setStep(2)}>Continue</Btn>
            </>
          )}
          {step===2 && (
            <>
              <div style={{marginBottom:18}}>
                <Label>Service</Label>
                <select value={data.service} onChange={e=>set("service",e.target.value)} style={inputStyle}>
                  <option>Bridal Makeup — PKR 25,000 · 3 hr</option>
                  <option>Party Makeup — PKR 8,000 · 90 min</option>
                  <option>Hair Color — PKR 6,500 · 2 hr</option>
                  <option>Keratin Treatment — PKR 12,500 · 2.5 hr</option>
                  <option>Facial Glow — PKR 4,000 · 60 min</option>
                </select>
              </div>
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:18,marginBottom:18}}>
                <Field label="Preferred date" type="date" value={data.date} onChange={v=>set("date",v)}/>
                <div>
                  <Label>Time slot</Label>
                  <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:6}}>
                    {["10:00 AM","12:00 PM","02:00 PM","04:00 PM","06:00 PM","07:30 PM"].map(t=>(
                      <button key={t} onClick={()=>set("time",t)} style={{
                        padding:"10px",border:`1px solid ${data.time===t?"var(--ihb-gold-deep)":"var(--border-strong)"}`,
                        background:data.time===t?"var(--ihb-cream)":"#fff",
                        fontSize:12,cursor:"pointer",fontFamily:"var(--font-sans)",
                        color:"var(--ihb-charcoal)",borderRadius:4
                      }}>{t}</button>
                    ))}
                  </div>
                </div>
              </div>
              <div style={{marginBottom:24}}>
                <Label>Notes (optional)</Label>
                <textarea placeholder="Any special requests…" style={{...inputStyle,minHeight:80,resize:"vertical",fontFamily:"var(--font-sans)"}}/>
              </div>
              <div style={{display:"flex",gap:12}}>
                <Btn variant="ghost" onClick={()=>setStep(1)}>Back</Btn>
                <Btn onClick={()=>setStep(3)}>Review</Btn>
              </div>
            </>
          )}
          {step===3 && (
            <div style={{textAlign:"center",padding:"20px 0"}}>
              <div style={{width:72,height:72,borderRadius:"50%",background:"var(--ihb-cream)",display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 24px",border:"1px solid var(--border-gold)"}}>
                <Icon name="check" size={32} color="var(--ihb-gold-deep)"/>
              </div>
              <h3 style={{fontFamily:"var(--font-serif)",fontSize:28,fontWeight:500,margin:"0 0 8px",color:"var(--ihb-charcoal)"}}>Reservation confirmed</h3>
              <p style={{color:"var(--fg-2)",fontSize:15,marginBottom:24}}>We'll WhatsApp you a confirmation shortly.</p>
              <div style={{background:"var(--ihb-cream)",padding:24,borderRadius:6,textAlign:"left",marginBottom:24}}>
                <div style={{fontSize:11,letterSpacing:".18em",textTransform:"uppercase",color:"var(--fg-3)",marginBottom:6}}>Reference</div>
                <div style={{fontFamily:"var(--font-mono)",fontSize:18,color:"var(--ihb-charcoal)",fontWeight:600,marginBottom:14}}>IHB-2026-0512-A47</div>
                <div style={{fontSize:13,color:"var(--fg-2)",lineHeight:1.8}}>
                  <div><b style={{color:"var(--ihb-charcoal)"}}>{data.name||"Ayesha Khan"}</b> · {data.gender}</div>
                  <div>{data.service.split("—")[0]}</div>
                  <div>{data.date} · {data.time}</div>
                </div>
              </div>
              <a href="https://wa.me/923435189171" style={{display:"inline-flex",alignItems:"center",gap:8,padding:"14px 26px",background:"#25D366",color:"#fff",fontFamily:"var(--font-sans)",fontSize:13,fontWeight:600,letterSpacing:".12em",textTransform:"uppercase",textDecoration:"none",borderRadius:4}}>
                <Icon name="messageCircle" size={16} color="#fff"/> Confirm via WhatsApp
              </a>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

const inputStyle = {
  width:"100%",padding:"12px 14px",border:"1px solid var(--border-strong)",
  background:"#fff",fontFamily:"var(--font-sans)",fontSize:14,color:"var(--ihb-charcoal)",
  borderRadius:4,outline:"none",boxSizing:"border-box"
};
const Label = ({children}) => (
  <label style={{display:"block",fontSize:11,color:"var(--fg-2)",letterSpacing:".06em",marginBottom:6,fontWeight:500,textTransform:"uppercase"}}>{children}</label>
);
const Field = ({label, value, onChange, type="text"}) => (
  <div><Label>{label}</Label><input type={type} value={value} onChange={e=>onChange&&onChange(e.target.value)} style={inputStyle}/></div>
);
const Btn = ({children, onClick, variant}) => (
  <button onClick={onClick} style={{
    flex:1,padding:"16px",border:"none",cursor:"pointer",
    fontFamily:"var(--font-sans)",fontSize:13,fontWeight:600,letterSpacing:".12em",textTransform:"uppercase",
    background: variant==="ghost"?"transparent":"var(--ihb-black)",
    color: variant==="ghost"?"var(--ihb-charcoal)":"var(--ihb-cream)",
    borderTop: variant==="ghost"?"1px solid var(--ihb-charcoal)":"none",
    borderBottom: variant==="ghost"?"1px solid var(--ihb-charcoal)":"none",
    borderLeft: variant==="ghost"?"1px solid var(--ihb-charcoal)":"none",
    borderRight: variant==="ghost"?"1px solid var(--ihb-charcoal)":"none",
  }}>{children}</button>
);

const ServicesPage = () => {
  const [filter, setFilter] = React.useState("All");
  const services = [
    {tag:"Ladies",cat:"Hair",t:"Ladies Haircut",d:"Layered, blunt, or signature shape — by your stylist of choice.",p:"PKR 1,500",dur:"45 min"},
    {tag:"Ladies",cat:"Color",t:"Hair Color",d:"Single tone, balayage, or highlights using premium ammonia-free dyes.",p:"PKR 6,500",dur:"2 hr"},
    {tag:"Ladies",cat:"Skin",t:"Facial Glow",d:"Deep-cleanse, exfoliation, and a brightening mask.",p:"PKR 4,000",dur:"60 min"},
    {tag:"Ladies",cat:"Bridal",t:"Bridal Makeup",d:"Camera-ready glamour, finished by hand. Includes draping.",p:"PKR 25,000",dur:"3 hr"},
    {tag:"Gents",cat:"Hair",t:"Gents Haircut",d:"Classic, fade, or scissor-cut. Includes wash and style.",p:"PKR 800",dur:"30 min"},
    {tag:"Gents",cat:"Beard",t:"Beard Styling",d:"Trim, shape, hot-towel, and beard oil treatment.",p:"PKR 600",dur:"30 min"},
    {tag:"Gents",cat:"Package",t:"Grooming Package",d:"Cut, beard, head massage, and a deep-clean facial.",p:"PKR 3,500",dur:"90 min"},
    {tag:"Package",cat:"Bridal",t:"Wedding Package",d:"Mehndi, Mayoun, Walima — all three days, fully styled.",p:"PKR 75,000",dur:"3 days"},
    {tag:"Ladies",cat:"Nails",t:"Manicure & Pedicure",d:"Soak, buff, polish. Available in classic or gel.",p:"PKR 2,200",dur:"75 min"}
  ];
  const cats = ["All","Hair","Color","Skin","Bridal","Beard","Package","Nails"];
  const visible = filter==="All" ? services : services.filter(s=>s.cat===filter);

  return (
    <section style={{padding:"160px 48px 96px",background:"var(--ihb-cream-soft)",minHeight:"100vh"}}>
      <div style={{maxWidth:1280,margin:"0 auto"}}>
        <div style={{textAlign:"center",marginBottom:48}}>
          <span className="ihb-eyebrow">Our Services</span>
          <h1 style={{fontFamily:"var(--font-serif)",fontSize:56,fontWeight:500,margin:"14px 0 12px",color:"var(--ihb-charcoal)"}}>
            Every service, <span style={{fontFamily:"var(--font-serif-2)",fontStyle:"italic",color:"var(--ihb-gold-deep)"}}>by appointment.</span>
          </h1>
          <p style={{color:"var(--fg-2)",fontSize:16,maxWidth:520,margin:"0 auto"}}>Browse by category. Tap any service to book your seat.</p>
        </div>
        <div style={{display:"flex",justifyContent:"center",gap:8,marginBottom:40,flexWrap:"wrap"}}>
          {cats.map(c=>(
            <button key={c} onClick={()=>setFilter(c)} style={{
              padding:"10px 20px",border:`1px solid ${filter===c?"var(--ihb-charcoal)":"var(--border-strong)"}`,
              background:filter===c?"var(--ihb-charcoal)":"transparent",
              color:filter===c?"var(--ihb-cream)":"var(--ihb-charcoal)",
              fontSize:12,fontWeight:500,letterSpacing:".06em",cursor:"pointer",
              fontFamily:"var(--font-sans)",borderRadius:999
            }}>{c}</button>
          ))}
        </div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:28}}>
          {visible.map(s=><ServiceCard key={s.t} tag={s.tag} tagColor={s.tag.toLowerCase()==="package"?"package":s.tag.toLowerCase()} title={s.t} desc={s.d} price={s.p} dur={s.dur}/>)}
        </div>
      </div>
    </section>
  );
};

Object.assign(window, { BookingForm, ServicesPage });
