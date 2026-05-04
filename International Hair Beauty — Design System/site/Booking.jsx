// Booking flow: Service → Stylist → Date/Time → Customer → Confirm
const TIME_SLOTS = ["10:00 AM","10:30 AM","11:00 AM","11:30 AM","12:00 PM","12:30 PM","02:00 PM","02:30 PM","03:00 PM","04:00 PM","04:30 PM","05:00 PM","05:30 PM","06:00 PM","06:30 PM","07:00 PM","07:30 PM","08:00 PM"];

// fake "real-time" availability — deterministic per date+stylist+slot
const isAvail = (dateKey, stylistId, slot) => {
  let h = 0;
  const s = (dateKey + stylistId + slot);
  for (let i=0;i<s.length;i++) h = (h*31 + s.charCodeAt(i)) >>> 0;
  return (h % 7) > 1; // ~70% available
};

const Calendar = ({ value, onChange }) => {
  const today = new Date();
  const [view, setView] = React.useState(new Date(today.getFullYear(), today.getMonth(), 1));
  const month = view.toLocaleString("en-US",{month:"long",year:"numeric"});
  const startDay = (new Date(view.getFullYear(),view.getMonth(),1).getDay() + 6) % 7; // Mon-first
  const daysInMonth = new Date(view.getFullYear(),view.getMonth()+1,0).getDate();
  const selKey = value;
  return (
    <div style={{background:"#fff",border:"1px solid var(--border)",borderRadius:6,padding:18}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14}}>
        <button onClick={()=>setView(new Date(view.getFullYear(),view.getMonth()-1,1))} style={calBtn}><Icon name="chevronLeft" size={14}/></button>
        <span style={{fontFamily:"var(--font-serif)",fontSize:16,fontWeight:600,color:"var(--ihb-charcoal)"}}>{month}</span>
        <button onClick={()=>setView(new Date(view.getFullYear(),view.getMonth()+1,1))} style={calBtn}><Icon name="chevronRight" size={14}/></button>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(7,1fr)",gap:4,marginBottom:6}}>
        {["M","T","W","T","F","S","S"].map((d,i)=><div key={i} style={{textAlign:"center",fontSize:10,color:"var(--fg-3)",letterSpacing:".18em",padding:6}}>{d}</div>)}
      </div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(7,1fr)",gap:4}}>
        {Array(startDay).fill(0).map((_,i)=><div key={"e"+i}/>)}
        {Array(daysInMonth).fill(0).map((_,i)=>{
          const d = i+1;
          const date = new Date(view.getFullYear(),view.getMonth(),d);
          const key = date.toISOString().slice(0,10);
          const isPast = date < new Date(today.getFullYear(),today.getMonth(),today.getDate());
          const isSel = selKey === key;
          const isToday = key === new Date().toISOString().slice(0,10);
          const closed = date.getDay() === 0; // Sunday closed
          const disabled = isPast || closed;
          return (
            <button key={d} disabled={disabled} onClick={()=>onChange(key)} style={{
              aspectRatio:"1",border:"none",borderRadius:4,cursor:disabled?"not-allowed":"pointer",
              background: isSel?"var(--ihb-black)":isToday?"var(--ihb-cream)":"transparent",
              color: isSel?"var(--ihb-gold)":disabled?"var(--fg-3)":"var(--ihb-charcoal)",
              fontFamily:"var(--font-sans)",fontSize:13,fontWeight:isSel?600:400,
              opacity:disabled?0.35:1,
              transition:"all .2s var(--ease-out)",
              position:"relative"
            }}>
              {d}
              {closed && !isPast && <div style={{position:"absolute",bottom:2,left:"50%",transform:"translateX(-50%)",width:4,height:1,background:"var(--fg-3)"}}/>}
            </button>
          );
        })}
      </div>
      <div style={{marginTop:12,paddingTop:12,borderTop:"1px solid var(--border)",fontSize:10,color:"var(--fg-3)",letterSpacing:".06em",display:"flex",gap:14}}>
        <span><span style={{display:"inline-block",width:8,height:8,background:"var(--ihb-cream)",marginRight:6,verticalAlign:"middle"}}/>Today</span>
        <span><span style={{display:"inline-block",width:8,height:8,background:"var(--ihb-black)",marginRight:6,verticalAlign:"middle"}}/>Selected</span>
        <span style={{marginLeft:"auto"}}>Sundays by appointment only</span>
      </div>
    </div>
  );
};
const calBtn = {width:32,height:32,border:"none",background:"transparent",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",borderRadius:4};

const BookingFlow = ({ initial, cart, setCart, onDone, lang }) => {
  const t = T[lang];
  const [step, setStep] = React.useState(1);
  const [items, setItems] = React.useState(cart.length > 0 ? [...cart] : initial ? [{...initial, qty:1}] : [{...SERVICES[0], qty:1}]);
  const [stylist, setStylist] = React.useState("any");
  const [date, setDate] = React.useState(() => {
    const d = new Date(); d.setDate(d.getDate()+2);
    return d.toISOString().slice(0,10);
  });
  const [time, setTime] = React.useState("");
  const [data, setData] = React.useState({name:"", phone:"", email:"", notes:"", gender:"Men"});
  const set = (k,v) => setData(d=>({...d,[k]:v}));

  const total = items.reduce((a,b)=>a+b.price*(b.qty||1),0);
  const totalDur = items.reduce((a,b)=>a+b.dur*(b.qty||1),0);

  const removeItem = (id) => setItems(it => it.filter(x=>x.id!==id));
  const updateQty = (id, q) => setItems(it => it.map(x=>x.id===id?{...x,qty:Math.max(1,q)}:x));
  const addService = (s) => setItems(it => it.some(x=>x.id===s.id) ? it : [...it, {...s, qty:1}]);

  const stylistObj = stylist==="any" ? {name:t.anyStylist} : STYLISTS.find(s=>s.id===stylist);
  const ref = "IHB-" + new Date().getFullYear() + "-" + (date||"").replace(/-/g,"").slice(4) + "-" + Math.floor(Math.random()*900+100);

  React.useEffect(()=>{ window.scrollTo(0,0); }, [step]);

  return (
    <section data-screen-label="Booking" style={{padding:"110px 32px 96px",background:"var(--ihb-cream-soft)",minHeight:"100vh"}}>
      <div style={{maxWidth:1100,margin:"0 auto"}}>
        <div style={{textAlign:"center",marginBottom:36}}>
          <span className="ihb-eyebrow">Reserve your seat</span>
          <h1 style={{fontFamily:"var(--font-serif)",fontSize:"clamp(32px,4vw,52px)",fontWeight:500,margin:"12px 0 8px",color:"var(--ihb-charcoal)"}}>
            Book your <span style={{fontFamily:"var(--font-serif-2)",fontStyle:"italic",color:"var(--ihb-gold-deep)"}}>appointment.</span>
          </h1>
          <p style={{color:"var(--fg-2)",fontSize:14}}>Step {step} of 5 · ~90 seconds</p>
        </div>

        {/* Progress */}
        <div style={{display:"flex",justifyContent:"center",gap:8,marginBottom:36}}>
          {["Services","Stylist","Date & Time","Your details","Confirm"].map((label,i)=>(
            <div key={i} style={{display:"flex",alignItems:"center",gap:8}}>
              <div style={{width:28,height:28,borderRadius:"50%",border:`1px solid ${i+1<=step?"var(--ihb-gold-deep)":"var(--border-strong)"}`,background:i+1<step?"var(--ihb-gold-deep)":i+1===step?"var(--ihb-cream)":"transparent",color:i+1<step?"#fff":i+1===step?"var(--ihb-charcoal)":"var(--fg-3)",display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"var(--font-serif)",fontSize:13,fontWeight:600}}>
                {i+1<step ? <Icon name="check" size={12} color="#fff" strokeWidth={2.5}/> : i+1}
              </div>
              <span style={{fontSize:11,letterSpacing:".06em",color:i+1===step?"var(--ihb-charcoal)":"var(--fg-3)",fontWeight:i+1===step?600:500,marginRight:i<4?12:0,display:i+1===step?"inline":"none"}}>{label}</span>
              {i<4 && <div style={{width:24,height:1,background:"var(--border)"}}/>}
            </div>
          ))}
        </div>

        <div style={{display:"grid",gridTemplateColumns: step<5 ? "1.5fr 1fr" : "1fr", gap:32}}>
          <div style={{background:"#fff",padding:36,borderRadius:8,boxShadow:"var(--shadow-sm)"}}>
            {step===1 && (
              <>
                <h2 style={{fontFamily:"var(--font-serif)",fontSize:24,fontWeight:600,color:"var(--ihb-charcoal)",margin:"0 0 6px"}}>Choose your services</h2>
                <p style={{fontSize:13,color:"var(--fg-2)",margin:"0 0 24px"}}>Add as many as you'd like — we'll book them in one visit.</p>
                <div style={{display:"flex",flexDirection:"column",gap:10,marginBottom:20}}>
                  {items.map(it => (
                    <div key={it.id} style={{display:"flex",gap:14,alignItems:"center",padding:"14px",background:"var(--ihb-cream)",borderRadius:6}}>
                      <img src={it.img} width="56" height="56" style={{objectFit:"cover",borderRadius:4}}/>
                      <div style={{flex:1}}>
                        <div style={{fontFamily:"var(--font-serif)",fontSize:16,fontWeight:600,color:"var(--ihb-charcoal)"}}>{it.t}</div>
                        <div style={{fontSize:11,color:"var(--fg-3)"}}>{minToHr(it.dur)} · {fmt(it.price)}</div>
                      </div>
                      <div style={{display:"flex",alignItems:"center",gap:6,background:"#fff",borderRadius:999,padding:"3px"}}>
                        <button onClick={()=>updateQty(it.id, (it.qty||1)-1)} style={qtyBtn}><Icon name="minus" size={11}/></button>
                        <span style={{fontSize:12,fontWeight:600,minWidth:20,textAlign:"center"}}>{it.qty||1}</span>
                        <button onClick={()=>updateQty(it.id, (it.qty||1)+1)} style={qtyBtn}><Icon name="plus" size={11}/></button>
                      </div>
                      <button onClick={()=>removeItem(it.id)} style={{...qtyBtn, color:"var(--fg-3)"}}><Icon name="trash" size={13}/></button>
                    </div>
                  ))}
                </div>
                <details style={{marginBottom:24}}>
                  <summary style={{fontSize:12,fontWeight:600,letterSpacing:".06em",color:"var(--ihb-gold-deep)",cursor:"pointer"}}>+ Add another service</summary>
                  <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8,marginTop:14}}>
                    {SERVICES.filter(s=>!items.some(i=>i.id===s.id)).slice(0,8).map(s => (
                      <button key={s.id} onClick={()=>addService(s)} style={{display:"flex",gap:10,padding:10,border:"1px solid var(--border)",background:"#fff",cursor:"pointer",borderRadius:4,alignItems:"center",textAlign:"left",fontFamily:"var(--font-sans)"}}>
                        <img src={s.img} width="36" height="36" style={{objectFit:"cover",borderRadius:3}}/>
                        <div style={{flex:1,minWidth:0}}>
                          <div style={{fontSize:12,fontWeight:600,color:"var(--ihb-charcoal)",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{s.t}</div>
                          <div style={{fontSize:10,color:"var(--ihb-gold-deep)"}}>{fmt(s.price)}</div>
                        </div>
                        <Icon name="plus" size={14} color="var(--ihb-charcoal)"/>
                      </button>
                    ))}
                  </div>
                </details>
                <button onClick={()=>setStep(2)} disabled={items.length===0} style={primaryBtn(items.length===0)}>{t.continue} <Icon name="arrowRight" size={14}/></button>
              </>
            )}

            {step===2 && (
              <>
                <h2 style={{fontFamily:"var(--font-serif)",fontSize:24,fontWeight:600,color:"var(--ihb-charcoal)",margin:"0 0 6px"}}>{t.chooseStylist}</h2>
                <p style={{fontSize:13,color:"var(--fg-2)",margin:"0 0 24px"}}>Pick a senior artist, or let us match you with the right one.</p>
                <button onClick={()=>setStylist("any")} style={{
                  display:"flex",gap:14,alignItems:"center",width:"100%",padding:"16px 18px",
                  background: stylist==="any"?"var(--ihb-cream)":"#fff",
                  border:`1px solid ${stylist==="any"?"var(--ihb-gold-deep)":"var(--border)"}`,
                  borderRadius:6,cursor:"pointer",fontFamily:"var(--font-sans)",textAlign:"left",marginBottom:14
                }}>
                  <div style={{width:48,height:48,borderRadius:"50%",background:"var(--ihb-gold-soft)",display:"flex",alignItems:"center",justifyContent:"center"}}>
                    <Icon name="sparkles" size={20} color="var(--ihb-gold-deep)"/>
                  </div>
                  <div style={{flex:1}}>
                    <div style={{fontFamily:"var(--font-serif)",fontSize:16,fontWeight:600,color:"var(--ihb-charcoal)"}}>{t.anyStylist}</div>
                    <div style={{fontSize:12,color:"var(--fg-2)"}}>We'll match you to a stylist who specializes in your services</div>
                  </div>
                  {stylist==="any" && <Icon name="check" size={18} color="var(--ihb-gold-deep)" strokeWidth={2.5}/>}
                </button>
                <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>
                  {STYLISTS.map(st => (
                    <button key={st.id} onClick={()=>setStylist(st.id)} style={{
                      display:"flex",gap:12,alignItems:"center",padding:"14px",
                      background: stylist===st.id?"var(--ihb-cream)":"#fff",
                      border:`1px solid ${stylist===st.id?"var(--ihb-gold-deep)":"var(--border)"}`,
                      borderRadius:6,cursor:"pointer",fontFamily:"var(--font-sans)",textAlign:"left"
                    }}>
                      <img src={st.img} width="46" height="46" style={{objectFit:"cover",borderRadius:"50%"}}/>
                      <div style={{flex:1,minWidth:0}}>
                        <div style={{fontFamily:"var(--font-serif)",fontSize:14,fontWeight:600,color:"var(--ihb-charcoal)"}}>{st.name}</div>
                        <div style={{fontSize:11,color:"var(--ihb-gold-deep)"}}>{st.role} · ★ {st.rating}</div>
                      </div>
                    </button>
                  ))}
                </div>
                <div style={{display:"flex",gap:10,marginTop:24}}>
                  <button onClick={()=>setStep(1)} style={ghostBtn}><Icon name="arrowLeft" size={14}/> {t.back}</button>
                  <button onClick={()=>setStep(3)} style={primaryBtn(false)}>{t.continue} <Icon name="arrowRight" size={14}/></button>
                </div>
              </>
            )}

            {step===3 && (
              <>
                <h2 style={{fontFamily:"var(--font-serif)",fontSize:24,fontWeight:600,color:"var(--ihb-charcoal)",margin:"0 0 6px"}}>{t.pickDate} & {t.pickTime}</h2>
                <p style={{fontSize:13,color:"var(--fg-2)",margin:"0 0 24px"}}>Real-time availability. Slots update as others book.</p>
                <div style={{display:"grid",gridTemplateColumns:"1.1fr 1fr",gap:24}}>
                  <Calendar value={date} onChange={d=>{setDate(d); setTime("");}}/>
                  <div>
                    <div style={{fontSize:11,color:"var(--fg-2)",letterSpacing:".18em",textTransform:"uppercase",marginBottom:12,fontWeight:600}}>Available slots</div>
                    <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:6,maxHeight:340,overflowY:"auto",paddingRight:4}}>
                      {TIME_SLOTS.map(slot => {
                        const ok = isAvail(date, stylist, slot);
                        return (
                          <button key={slot} disabled={!ok} onClick={()=>setTime(slot)} style={{
                            padding:"11px 8px",border:`1px solid ${time===slot?"var(--ihb-gold-deep)":"var(--border)"}`,
                            background: time===slot?"var(--ihb-cream)":ok?"#fff":"transparent",
                            color: !ok?"var(--fg-3)":"var(--ihb-charcoal)",
                            fontSize:12,fontWeight:time===slot?600:500,cursor:ok?"pointer":"not-allowed",
                            fontFamily:"var(--font-sans)",borderRadius:4,
                            opacity: ok?1:0.4,
                            textDecoration:!ok?"line-through":"none"
                          }}>{slot}</button>
                        );
                      })}
                    </div>
                  </div>
                </div>
                <div style={{display:"flex",gap:10,marginTop:24}}>
                  <button onClick={()=>setStep(2)} style={ghostBtn}><Icon name="arrowLeft" size={14}/> {t.back}</button>
                  <button onClick={()=>setStep(4)} disabled={!time} style={primaryBtn(!time)}>{t.continue} <Icon name="arrowRight" size={14}/></button>
                </div>
              </>
            )}

            {step===4 && (
              <>
                <h2 style={{fontFamily:"var(--font-serif)",fontSize:24,fontWeight:600,color:"var(--ihb-charcoal)",margin:"0 0 6px"}}>Your details</h2>
                <p style={{fontSize:13,color:"var(--fg-2)",margin:"0 0 24px"}}>So we can confirm and send a friendly reminder.</p>
                <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14,marginBottom:14}}>
                  <Field label="Full name" value={data.name} onChange={v=>set("name",v)} placeholder="Hassan Khan"/>
                  <Field label="Phone / WhatsApp" value={data.phone} onChange={v=>set("phone",v)} placeholder="+92 343 0000000"/>
                </div>
                <Field label="Email (optional)" value={data.email} onChange={v=>set("email",v)} placeholder="hassan@example.com"/>
                <div style={{marginTop:14,marginBottom:14}}>
                  <Label>Service for</Label>
                  <div style={{display:"flex",gap:8}}>
                    {["Men","Groom","Kids"].map(g=>(
                      <button key={g} onClick={()=>set("gender",g)} style={{
                        flex:1,padding:"12px",border:`1px solid ${data.gender===g?"var(--ihb-gold-deep)":"var(--border)"}`,
                        background:data.gender===g?"var(--ihb-cream)":"#fff",cursor:"pointer",fontFamily:"var(--font-sans)",fontSize:13,fontWeight:500,color:"var(--ihb-charcoal)",borderRadius:4
                      }}>{g}</button>
                    ))}
                  </div>
                </div>
                <Label>Notes (optional)</Label>
                <textarea placeholder="Any special requests, allergies, or references…" value={data.notes} onChange={e=>set("notes",e.target.value)} style={{...inputStyle,minHeight:80,resize:"vertical",fontFamily:"var(--font-sans)"}}/>
                <div style={{display:"flex",gap:10,marginTop:24}}>
                  <button onClick={()=>setStep(3)} style={ghostBtn}><Icon name="arrowLeft" size={14}/> {t.back}</button>
                  <button onClick={()=>setStep(5)} disabled={!data.name||!data.phone} style={primaryBtn(!data.name||!data.phone)}>{t.review} <Icon name="arrowRight" size={14}/></button>
                </div>
              </>
            )}

            {step===5 && (
              <div style={{textAlign:"center",padding:"20px 0"}}>
                <div style={{width:80,height:80,borderRadius:"50%",background:"var(--ihb-cream)",display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 24px",border:"1px solid var(--border-gold)"}}>
                  <Icon name="check" size={36} color="var(--ihb-gold-deep)" strokeWidth={1.8}/>
                </div>
                <h2 style={{fontFamily:"var(--font-serif)",fontSize:32,fontWeight:500,margin:"0 0 6px",color:"var(--ihb-charcoal)"}}>{t.reservation}</h2>
                <p style={{color:"var(--fg-2)",fontSize:14,marginBottom:24}}>We'll WhatsApp you a confirmation shortly.</p>
                <div style={{background:"var(--ihb-cream)",padding:28,borderRadius:6,textAlign:"left",marginBottom:24,maxWidth:520,marginInline:"auto"}}>
                  <div style={{fontSize:10,letterSpacing:".22em",textTransform:"uppercase",color:"var(--fg-3)",marginBottom:4}}>Reference</div>
                  <div style={{fontFamily:"var(--font-mono)",fontSize:18,color:"var(--ihb-charcoal)",fontWeight:600,marginBottom:18,letterSpacing:".05em"}}>{ref}</div>
                  <div style={{fontSize:13,color:"var(--fg-2)",lineHeight:1.9}}>
                    <div><b style={{color:"var(--ihb-charcoal)"}}>{data.name||"Guest"}</b> · {data.gender}</div>
                    <div>{items.map(i=>i.t).join(" + ")}</div>
                    <div>With {stylistObj.name}</div>
                    <div>{date} · {time}</div>
                    <div style={{marginTop:8,paddingTop:8,borderTop:"1px solid var(--border-gold)",fontWeight:600,color:"var(--ihb-charcoal)"}}>Total: {fmt(total)} · {minToHr(totalDur)}</div>
                  </div>
                </div>
                <div style={{display:"flex",gap:10,justifyContent:"center"}}>
                  <a href="https://wa.me/923435189171" target="_blank" style={{display:"inline-flex",alignItems:"center",gap:8,padding:"14px 24px",background:"#25D366",color:"#fff",fontFamily:"var(--font-sans)",fontSize:12,fontWeight:600,letterSpacing:".14em",textTransform:"uppercase",textDecoration:"none",borderRadius:4}}>
                    <Icon name="messageCircle" size={14} color="#fff"/> {t.confirmWA}
                  </a>
                  <button onClick={()=>{setCart([]); onDone();}} style={{padding:"14px 24px",background:"transparent",color:"var(--ihb-charcoal)",border:"1px solid var(--ihb-charcoal)",fontSize:12,fontWeight:600,letterSpacing:".14em",textTransform:"uppercase",cursor:"pointer",fontFamily:"var(--font-sans)",borderRadius:4}}>Done</button>
                </div>
              </div>
            )}
          </div>

          {/* Summary sidebar */}
          {step < 5 && (
            <div>
              <div style={{position:"sticky",top:90,background:"#fff",padding:24,borderRadius:8,boxShadow:"var(--shadow-sm)",border:"1px solid var(--border)"}}>
                <div className="ihb-eyebrow" style={{marginBottom:14}}>{t.yourCart}</div>
                <div style={{display:"flex",flexDirection:"column",gap:12,marginBottom:18}}>
                  {items.map(it => (
                    <div key={it.id} style={{display:"flex",gap:10,fontSize:13}}>
                      <div style={{flex:1}}>
                        <div style={{color:"var(--ihb-charcoal)",fontWeight:500}}>{it.t}{it.qty>1?` × ${it.qty}`:""}</div>
                        <div style={{fontSize:11,color:"var(--fg-3)",marginTop:2}}>{minToHr(it.dur)}</div>
                      </div>
                      <div style={{color:"var(--ihb-gold-deep)",fontWeight:600,fontFamily:"var(--font-serif)"}}>{fmt(it.price*(it.qty||1))}</div>
                    </div>
                  ))}
                </div>
                {step >= 2 && (
                  <div style={{paddingTop:14,borderTop:"1px solid var(--border)",fontSize:12,color:"var(--fg-2)",marginBottom:10,display:"flex",justifyContent:"space-between"}}>
                    <span>Stylist</span><span style={{color:"var(--ihb-charcoal)",fontWeight:500}}>{stylistObj.name}</span>
                  </div>
                )}
                {step >= 3 && time && (
                  <div style={{fontSize:12,color:"var(--fg-2)",marginBottom:14,display:"flex",justifyContent:"space-between"}}>
                    <span>When</span><span style={{color:"var(--ihb-charcoal)",fontWeight:500}}>{date} · {time}</span>
                  </div>
                )}
                <div style={{paddingTop:14,borderTop:"1px solid var(--border-gold)",display:"flex",justifyContent:"space-between",alignItems:"baseline"}}>
                  <span style={{fontSize:11,letterSpacing:".18em",textTransform:"uppercase",color:"var(--fg-3)"}}>Total</span>
                  <div style={{textAlign:"right"}}>
                    <div style={{fontFamily:"var(--font-serif)",fontSize:24,color:"var(--ihb-gold-deep)",fontWeight:600}}>{fmt(total)}</div>
                    <div style={{fontSize:11,color:"var(--fg-3)"}}>{minToHr(totalDur)} · pay at salon</div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

const inputStyle = {width:"100%",padding:"12px 14px",border:"1px solid var(--border)",background:"#fff",fontFamily:"var(--font-sans)",fontSize:14,color:"var(--ihb-charcoal)",borderRadius:4,outline:"none",boxSizing:"border-box"};
const Label = ({children}) => <label style={{display:"block",fontSize:11,color:"var(--fg-2)",letterSpacing:".06em",marginBottom:6,fontWeight:600,textTransform:"uppercase"}}>{children}</label>;
const Field = ({label,value,onChange,placeholder,type="text"}) => (
  <div><Label>{label}</Label><input type={type} value={value} placeholder={placeholder} onChange={e=>onChange(e.target.value)} style={inputStyle}/></div>
);
const qtyBtn = {width:24,height:24,border:"none",background:"transparent",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",borderRadius:"50%"};
const primaryBtn = (disabled) => ({padding:"15px 26px",background:disabled?"var(--border-strong)":"var(--ihb-black)",color:disabled?"var(--fg-3)":"var(--ihb-cream)",border:"none",fontSize:12,fontWeight:600,letterSpacing:".14em",textTransform:"uppercase",cursor:disabled?"not-allowed":"pointer",fontFamily:"var(--font-sans)",display:"inline-flex",alignItems:"center",gap:8,borderRadius:4,marginRight:8});
const ghostBtn = {padding:"15px 26px",background:"transparent",color:"var(--ihb-charcoal)",border:"1px solid var(--ihb-charcoal)",fontSize:12,fontWeight:600,letterSpacing:".14em",textTransform:"uppercase",cursor:"pointer",fontFamily:"var(--font-sans)",display:"inline-flex",alignItems:"center",gap:8,borderRadius:4};

// === Cart Drawer ===
const CartDrawer = ({ open, onClose, cart, setCart, onCheckout, lang }) => {
  if (!open) return null;
  const t = T[lang];
  const total = cart.reduce((a,b)=>a+b.price*(b.qty||1),0);
  const portalTarget = (typeof document !== "undefined") ? document.body : null;
  const drawer = (
    <>
      <div onClick={onClose} style={{position:"fixed",inset:0,background:"rgba(11,11,12,0.5)",zIndex:90,backdropFilter:"blur(4px)"}}/>
      <div style={{position:"fixed",top:0,right:0,bottom:0,width:420,background:"#fff",zIndex:91,display:"flex",flexDirection:"column",boxShadow:"var(--shadow-lg)"}}>
        <div style={{padding:"24px 28px",display:"flex",justifyContent:"space-between",alignItems:"center",borderBottom:"1px solid var(--border)"}}>
          <div>
            <span className="ihb-eyebrow">{t.yourCart}</span>
            <h3 style={{fontFamily:"var(--font-serif)",fontSize:22,fontWeight:600,color:"var(--ihb-charcoal)",margin:"4px 0 0"}}>{cart.length} {cart.length===1?"service":"services"}</h3>
          </div>
          <button onClick={onClose} style={{...qtyBtn,width:32,height:32}}><Icon name="x" size={16} color="var(--ihb-charcoal)"/></button>
        </div>
        <div style={{flex:1,overflowY:"auto",padding:"20px 28px"}}>
          {cart.length === 0 ? (
            <div style={{textAlign:"center",padding:"60px 0",fontFamily:"var(--font-serif-2)",fontStyle:"italic",fontSize:18,color:"var(--fg-3)"}}>Your cart is empty.<br/>Browse services to add.</div>
          ) : (
            <div style={{display:"flex",flexDirection:"column",gap:14}}>
              {cart.map(it => (
                <div key={it.id} style={{display:"flex",gap:12,padding:"14px",background:"var(--ihb-cream-soft)",borderRadius:6}}>
                  <img src={it.img} width="60" height="60" style={{objectFit:"cover",borderRadius:4}}/>
                  <div style={{flex:1,minWidth:0}}>
                    <div style={{fontFamily:"var(--font-serif)",fontSize:14,fontWeight:600,color:"var(--ihb-charcoal)"}}>{it.t}</div>
                    <div style={{fontSize:11,color:"var(--fg-3)",margin:"3px 0 6px"}}>{minToHr(it.dur)}</div>
                    <div style={{fontFamily:"var(--font-serif)",fontSize:14,color:"var(--ihb-gold-deep)",fontWeight:600}}>{fmt(it.price*(it.qty||1))}</div>
                  </div>
                  <button onClick={()=>setCart(c=>c.filter(x=>x.id!==it.id))} style={{...qtyBtn,color:"var(--fg-3)"}}><Icon name="trash" size={13}/></button>
                </div>
              ))}
            </div>
          )}
        </div>
        {cart.length > 0 && (
          <div style={{padding:"24px 28px",borderTop:"1px solid var(--border)",background:"var(--ihb-cream-soft)"}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"baseline",marginBottom:14}}>
              <span style={{fontSize:11,letterSpacing:".18em",textTransform:"uppercase",color:"var(--fg-3)"}}>Total</span>
              <span style={{fontFamily:"var(--font-serif)",fontSize:24,color:"var(--ihb-gold-deep)",fontWeight:600}}>{fmt(total)}</span>
            </div>
            <button onClick={onCheckout} style={{width:"100%",padding:"15px",background:"var(--ihb-black)",color:"var(--ihb-cream)",border:"none",fontSize:12,fontWeight:600,letterSpacing:".14em",textTransform:"uppercase",cursor:"pointer",fontFamily:"var(--font-sans)",borderRadius:4,display:"flex",alignItems:"center",justifyContent:"center",gap:8}}>Checkout <Icon name="arrowRight" size={14}/></button>
          </div>
        )}
      </div>
    </>
  );
  return portalTarget ? ReactDOM.createPortal(drawer, portalTarget) : drawer;
};

// === Account / Profile ===
const AccountPage = ({ onNav, lang, user, onLogout }) => {
  const [tab, setTab] = React.useState("overview");
  const tabs = [["overview","Overview","user"],["history","History","clock"],["loyalty","Loyalty","award"],["gifts","Gift cards","gift"],["settings","Settings","settings"]];
  const u = user || { name: "Guest", tier: "Cream", email: "" };
  const firstName = u.name.split(" ")[0];
  const initials = u.name.split(" ").map(p=>p[0]).slice(0,2).join("").toUpperCase();
  return (
    <section data-screen-label="Account" style={{padding:"110px 32px 96px",background:"var(--ihb-cream-soft)",minHeight:"100vh"}}>
      <div style={{maxWidth:1180,margin:"0 auto"}}>
        <div style={{marginBottom:36}}>
          <span className="ihb-eyebrow">Welcome back</span>
          <h1 style={{fontFamily:"var(--font-serif)",fontSize:44,fontWeight:500,color:"var(--ihb-charcoal)",margin:"10px 0 0"}}>
            Hello, <span style={{fontFamily:"var(--font-serif-2)",fontStyle:"italic",color:"var(--ihb-gold-deep)"}}>{firstName}.</span>
          </h1>
        </div>
        <div style={{display:"grid",gridTemplateColumns:"260px 1fr",gap:24}}>
          <div style={{background:"#fff",borderRadius:8,boxShadow:"var(--shadow-sm)",padding:18,height:"fit-content"}}>
            <div style={{display:"flex",alignItems:"center",gap:12,padding:"10px 8px 18px",borderBottom:"1px solid var(--border)",marginBottom:14}}>
              <div style={{width:46,height:46,borderRadius:"50%",background:"var(--ihb-gold)",color:"var(--ihb-black)",display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"var(--font-display)",fontSize:15,fontWeight:700}}>{initials}</div>
              <div>
                <div style={{fontFamily:"var(--font-serif)",fontSize:14,fontWeight:600,color:"var(--ihb-charcoal)"}}>{u.name}</div>
                <div style={{fontSize:11,color:"var(--ihb-gold-deep)",letterSpacing:".06em"}}>★ {u.tier} Member</div>
              </div>
            </div>
            {tabs.map(([k,l,i]) => (
              <button key={k} onClick={()=>setTab(k)} style={{
                display:"flex",alignItems:"center",gap:12,width:"100%",padding:"12px 12px",
                background: tab===k?"var(--ihb-cream)":"transparent",
                border:"none",borderRadius:4,cursor:"pointer",fontFamily:"var(--font-sans)",
                fontSize:13,color:"var(--ihb-charcoal)",fontWeight:tab===k?600:500,textAlign:"left",marginBottom:4
              }}>
                <Icon name={i} size={15} color="var(--ihb-charcoal)"/> {l}
              </button>
            ))}
            <button onClick={()=>onLogout && onLogout()} style={{display:"flex",alignItems:"center",gap:12,width:"100%",padding:"12px 12px",background:"transparent",border:"none",cursor:"pointer",fontFamily:"var(--font-sans)",fontSize:13,color:"var(--fg-3)",textAlign:"left",marginTop:14,borderTop:"1px solid var(--border)"}}>
              <Icon name="logout" size={15} color="var(--fg-3)"/> Sign out
            </button>
          </div>

          <div style={{background:"#fff",borderRadius:8,boxShadow:"var(--shadow-sm)",padding:32,minHeight:520}}>
            {tab==="overview" && <AcctOverview onNav={onNav}/>}
            {tab==="history" && <AcctHistory/>}
            {tab==="loyalty" && <AcctLoyalty/>}
            {tab==="gifts" && <AcctGifts/>}
            {tab==="settings" && <AcctSettings/>}
          </div>
        </div>
      </div>
    </section>
  );
};

const AcctOverview = ({ onNav }) => (
  <>
    <h2 style={{fontFamily:"var(--font-serif)",fontSize:24,fontWeight:600,color:"var(--ihb-charcoal)",margin:"0 0 20px"}}>Overview</h2>
    <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:14,marginBottom:32}}>
      {[["Visits this year","8","calendar"],["Loyalty points","4,250","award"],["Member since","Mar 2023","sparkles"]].map(([l,v,i]) => (
        <div key={l} style={{padding:"22px 24px",background:"var(--ihb-cream)",borderRadius:6}}>
          <Icon name={i} size={20} color="var(--ihb-gold-deep)"/>
          <div style={{fontFamily:"var(--font-serif)",fontSize:32,fontWeight:600,color:"var(--ihb-charcoal)",margin:"8px 0 2px"}}>{v}</div>
          <div style={{fontSize:11,color:"var(--fg-3)",letterSpacing:".18em",textTransform:"uppercase"}}>{l}</div>
        </div>
      ))}
    </div>
    <h3 style={{fontFamily:"var(--font-serif)",fontSize:18,fontWeight:600,color:"var(--ihb-charcoal)",margin:"0 0 14px"}}>Upcoming appointment</h3>
    <div style={{padding:"22px 24px",background:"var(--ihb-cream)",borderRadius:6,display:"flex",alignItems:"center",gap:18,marginBottom:24}}>
      <div style={{width:56,height:56,borderRadius:6,background:"var(--ihb-black)",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",color:"var(--ihb-gold)"}}>
        <div style={{fontSize:10,letterSpacing:".18em"}}>MAY</div>
        <div style={{fontFamily:"var(--font-serif)",fontSize:24,fontWeight:600,lineHeight:1}}>12</div>
      </div>
      <div style={{flex:1}}>
        <div style={{fontFamily:"var(--font-serif)",fontSize:18,fontWeight:600,color:"var(--ihb-charcoal)"}}>Groom's Package</div>
        <div style={{fontSize:13,color:"var(--fg-2)"}}>02:00 PM · with Hamza Raza</div>
      </div>
      <button style={{padding:"10px 18px",background:"transparent",color:"var(--ihb-charcoal)",border:"1px solid var(--ihb-charcoal)",fontSize:11,fontWeight:600,letterSpacing:".14em",textTransform:"uppercase",cursor:"pointer",fontFamily:"var(--font-sans)",borderRadius:4}}>Reschedule</button>
    </div>
    <button onClick={()=>onNav("booking")} style={{padding:"14px 26px",background:"var(--ihb-black)",color:"var(--ihb-cream)",border:"none",fontSize:12,fontWeight:600,letterSpacing:".14em",textTransform:"uppercase",cursor:"pointer",fontFamily:"var(--font-sans)",borderRadius:4}}>Book another</button>
  </>
);
const AcctHistory = () => (
  <>
    <h2 style={{fontFamily:"var(--font-serif)",fontSize:24,fontWeight:600,color:"var(--ihb-charcoal)",margin:"0 0 20px"}}>Visit history</h2>
    {[
      {d:"April 2026",s:"Premium Men's Cut",a:"Adnan Khan",p:1500},
      {d:"March 2026",s:"Men's Facial",a:"Saad Mehmood",p:2500},
      {d:"February 2026",s:"Haircut + Beard",a:"Zeeshan Ali",p:1300},
      {d:"January 2026",s:"Royal Shave",a:"Zeeshan Ali",p:900},
    ].map(v => (
      <div key={v.d} style={{display:"flex",alignItems:"center",gap:16,padding:"16px 0",borderBottom:"1px solid var(--border)"}}>
        <div style={{flex:1}}>
          <div style={{fontFamily:"var(--font-serif)",fontSize:16,fontWeight:600,color:"var(--ihb-charcoal)"}}>{v.s}</div>
          <div style={{fontSize:12,color:"var(--fg-2)",marginTop:2}}>{v.d} · with {v.a}</div>
        </div>
        <div style={{fontFamily:"var(--font-serif)",fontSize:16,color:"var(--ihb-gold-deep)",fontWeight:600}}>{fmt(v.p)}</div>
        <button style={{padding:"8px 14px",background:"transparent",color:"var(--ihb-charcoal)",border:"1px solid var(--border-strong)",fontSize:10,fontWeight:600,letterSpacing:".14em",textTransform:"uppercase",cursor:"pointer",fontFamily:"var(--font-sans)",borderRadius:4}}>Re-book</button>
      </div>
    ))}
  </>
);
const AcctLoyalty = () => (
  <>
    <h2 style={{fontFamily:"var(--font-serif)",fontSize:24,fontWeight:600,color:"var(--ihb-charcoal)",margin:"0 0 20px"}}>Loyalty</h2>
    <div style={{padding:32,background:"linear-gradient(135deg, var(--ihb-black) 0%, #2A2526 100%)",borderRadius:8,color:"var(--ihb-gold)",marginBottom:24,position:"relative",overflow:"hidden"}}>
      <div style={{position:"absolute",top:-30,right:-30,width:200,height:200,borderRadius:"50%",background:"radial-gradient(circle, rgba(201,169,106,0.2), transparent 70%)"}}/>
      <div style={{position:"relative"}}>
        <Icon name="award" size={28} color="var(--ihb-gold)"/>
        <div style={{fontFamily:"var(--font-serif)",fontSize:36,fontWeight:600,marginTop:14}}>Gold Member</div>
        <div style={{fontFamily:"var(--font-mono)",fontSize:13,letterSpacing:".18em",marginTop:8,color:"#B8AFA1"}}>•••• •••• 4250 PTS</div>
        <div style={{marginTop:24,height:6,background:"rgba(201,169,106,0.2)",borderRadius:3,overflow:"hidden"}}>
          <div style={{width:"42%",height:"100%",background:"var(--ihb-gold)"}}/>
        </div>
        <div style={{display:"flex",justifyContent:"space-between",marginTop:8,fontSize:11,color:"#B8AFA1"}}><span>Gold</span><span>Onyx · 5,750 pts to go</span></div>
      </div>
    </div>
    <h3 style={{fontFamily:"var(--font-serif)",fontSize:16,fontWeight:600,color:"var(--ihb-charcoal)",margin:"0 0 14px"}}>Available rewards</h3>
    {[["Free Men's Facial","2,000 pts"],["PKR 1,500 voucher","2,500 pts"],["Groom's Trial","8,000 pts"]].map(([t,p]) => (
      <div key={t} style={{display:"flex",alignItems:"center",gap:14,padding:"16px",background:"var(--ihb-cream)",borderRadius:6,marginBottom:8}}>
        <Icon name="gift" size={18} color="var(--ihb-gold-deep)"/>
        <div style={{flex:1,fontFamily:"var(--font-serif)",fontSize:14,color:"var(--ihb-charcoal)",fontWeight:500}}>{t}</div>
        <div style={{fontSize:11,color:"var(--fg-2)",letterSpacing:".14em"}}>{p}</div>
        <button style={{padding:"8px 14px",background:"var(--ihb-black)",color:"var(--ihb-cream)",border:"none",fontSize:10,fontWeight:600,letterSpacing:".14em",textTransform:"uppercase",cursor:"pointer",fontFamily:"var(--font-sans)",borderRadius:4}}>Redeem</button>
      </div>
    ))}
  </>
);
const AcctGifts = () => (
  <>
    <h2 style={{fontFamily:"var(--font-serif)",fontSize:24,fontWeight:600,color:"var(--ihb-charcoal)",margin:"0 0 8px"}}>Gift cards</h2>
    <p style={{color:"var(--fg-2)",fontSize:14,margin:"0 0 24px"}}>Send a treat. Beautifully presented, valid 12 months.</p>
    <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:14,marginBottom:24}}>
      {[3000,5000,10000].map(v => (
        <div key={v} style={{padding:"28px 20px",background:"linear-gradient(135deg, var(--ihb-cream) 0%, var(--ihb-pink) 100%)",borderRadius:8,border:"1px solid var(--border-gold)",textAlign:"center"}}>
          <Icon name="gift" size={22} color="var(--ihb-gold-deep)"/>
          <div style={{fontFamily:"var(--font-serif)",fontSize:28,fontWeight:600,color:"var(--ihb-charcoal)",marginTop:10}}>{fmt(v)}</div>
          <button style={{marginTop:14,padding:"10px 18px",background:"var(--ihb-black)",color:"var(--ihb-cream)",border:"none",fontSize:10,fontWeight:600,letterSpacing:".14em",textTransform:"uppercase",cursor:"pointer",fontFamily:"var(--font-sans)",borderRadius:4}}>Send card</button>
        </div>
      ))}
    </div>
  </>
);
const AcctSettings = () => (
  <>
    <h2 style={{fontFamily:"var(--font-serif)",fontSize:24,fontWeight:600,color:"var(--ihb-charcoal)",margin:"0 0 20px"}}>Settings</h2>
    {[["Full name","Hassan Khan"],["Phone","+92 343 5189171"],["Email","hassan@example.com"],["Preferred barber","Zeeshan Ali"]].map(([l,v]) => (
      <div key={l} style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"16px 0",borderBottom:"1px solid var(--border)"}}>
        <div><div style={{fontSize:11,letterSpacing:".14em",textTransform:"uppercase",color:"var(--fg-3)",marginBottom:3}}>{l}</div><div style={{fontFamily:"var(--font-serif)",fontSize:15,color:"var(--ihb-charcoal)",fontWeight:500}}>{v}</div></div>
        <button style={{padding:"8px 14px",background:"transparent",color:"var(--ihb-charcoal)",border:"1px solid var(--border-strong)",fontSize:10,fontWeight:600,letterSpacing:".14em",textTransform:"uppercase",cursor:"pointer",fontFamily:"var(--font-sans)",borderRadius:4}}>Edit</button>
      </div>
    ))}
  </>
);

Object.assign(window, { BookingFlow, CartDrawer, AccountPage });
