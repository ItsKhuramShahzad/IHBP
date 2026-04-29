// Admin dashboard UI kit components
const AdminIcon = window.Icon; // reuse from website kit not loaded — define minimal local

const Sidebar = ({ active, onNav }) => {
  const items = [
    {k:"dashboard", l:"Dashboard"},
    {k:"appointments", l:"Appointments", badge: 4},
    {k:"services", l:"Services"},
    {k:"offers", l:"Offers"},
    {k:"staff", l:"Staff"},
    {k:"gallery", l:"Gallery"},
    {k:"testimonials", l:"Testimonials"},
    {k:"blog", l:"Blog"},
    {k:"messages", l:"Messages", badge: 2},
    {k:"settings", l:"Settings"}
  ];
  return (
    <aside style={{
      width:248, background:"var(--ihb-black)", color:"var(--fg-on-dark)",
      display:"flex", flexDirection:"column", height:"100vh", position:"sticky", top:0,
      borderRight:"1px solid var(--border-on-dark)"
    }}>
      <div style={{padding:"24px 22px", borderBottom:"1px solid var(--border-on-dark)", display:"flex", alignItems:"center", gap:12}}>
        <img src="../../assets/monogram.svg" width="36" height="36" style={{borderRadius:4}}/>
        <div>
          <div style={{fontFamily:"var(--font-display)",fontSize:14,letterSpacing:2,color:"var(--ihb-cream)"}}>IHB ADMIN</div>
          <div style={{fontSize:10,color:"var(--ihb-gold)",letterSpacing:".18em",textTransform:"uppercase",marginTop:2}}>Muzaffarabad</div>
        </div>
      </div>
      <nav style={{flex:1, padding:"16px 12px", overflowY:"auto"}}>
        {items.map(it => (
          <button key={it.k} onClick={()=>onNav&&onNav(it.k)} style={{
            display:"flex", alignItems:"center", justifyContent:"space-between",
            width:"100%", padding:"11px 14px", marginBottom:2,
            background: active===it.k ? "rgba(201,169,106,0.12)" : "transparent",
            border:"none", borderLeft: active===it.k ? "2px solid var(--ihb-gold)" : "2px solid transparent",
            color: active===it.k ? "var(--ihb-gold)" : "var(--fg-on-dark-2)",
            fontFamily:"var(--font-sans)", fontSize:13, fontWeight:500,
            cursor:"pointer", textAlign:"left", letterSpacing:".02em"
          }}>
            <span>{it.l}</span>
            {it.badge && <span style={{background:"var(--ihb-pink-deep)",color:"#fff",fontSize:10,padding:"2px 7px",borderRadius:999,fontWeight:600}}>{it.badge}</span>}
          </button>
        ))}
      </nav>
      <div style={{padding:"16px 22px", borderTop:"1px solid var(--border-on-dark)", display:"flex", alignItems:"center", gap:10}}>
        <div style={{width:32,height:32,borderRadius:"50%",background:"linear-gradient(135deg,#C9A96A,#A6864A)",display:"flex",alignItems:"center",justifyContent:"center",color:"var(--ihb-black)",fontWeight:600,fontSize:12}}>S</div>
        <div style={{flex:1}}>
          <div style={{fontSize:12,color:"var(--ihb-cream)",fontWeight:500}}>Sumaira (Owner)</div>
          <div style={{fontSize:10,color:"var(--fg-3)"}}>admin@…hairbeauty.com</div>
        </div>
      </div>
    </aside>
  );
};

const Topbar = ({ title, subtitle }) => (
  <div style={{
    display:"flex", alignItems:"center", justifyContent:"space-between",
    padding:"22px 32px", borderBottom:"1px solid var(--border)", background:"#fff"
  }}>
    <div>
      <h1 style={{fontFamily:"var(--font-serif)",fontSize:26,fontWeight:600,margin:0,color:"var(--ihb-charcoal)"}}>{title}</h1>
      {subtitle && <div style={{fontSize:13,color:"var(--fg-3)",marginTop:4}}>{subtitle}</div>}
    </div>
    <div style={{display:"flex",alignItems:"center",gap:12}}>
      <input placeholder="Search…" style={{padding:"10px 14px",border:"1px solid var(--border-strong)",fontFamily:"var(--font-sans)",fontSize:13,borderRadius:4,width:240,outline:"none"}}/>
      <button style={{padding:"10px 18px",background:"var(--ihb-black)",color:"var(--ihb-cream)",border:"none",fontSize:12,fontWeight:600,letterSpacing:".12em",textTransform:"uppercase",cursor:"pointer",borderRadius:4}}>+ New Appointment</button>
    </div>
  </div>
);

const StatCard = ({ label, value, delta, accent }) => (
  <div style={{background:"#fff",padding:24,borderRadius:8,boxShadow:"var(--shadow-sm)",borderTop:`2px solid ${accent||"var(--ihb-gold)"}`}}>
    <div style={{fontSize:11,letterSpacing:".18em",textTransform:"uppercase",color:"var(--fg-3)",marginBottom:10}}>{label}</div>
    <div style={{fontFamily:"var(--font-serif)",fontSize:36,fontWeight:600,color:"var(--ihb-charcoal)",lineHeight:1}}>{value}</div>
    {delta && <div style={{fontSize:12,color:delta.startsWith("+")?"var(--success)":"var(--danger)",marginTop:8,fontWeight:500}}>{delta} this week</div>}
  </div>
);

const Dashboard = () => (
  <div style={{padding:32,background:"var(--ihb-cream-soft)",minHeight:"calc(100vh - 73px)"}}>
    <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:20,marginBottom:32}}>
      <StatCard label="Today's bookings" value="14" delta="+18%" accent="var(--ihb-gold)"/>
      <StatCard label="Pending" value="4" delta="+2" accent="var(--warning)"/>
      <StatCard label="This month" value="312" delta="+24%" accent="var(--ihb-pink-deep)"/>
      <StatCard label="Revenue (PKR)" value="486K" delta="+12%" accent="var(--success)"/>
    </div>

    <div style={{display:"grid",gridTemplateColumns:"2fr 1fr",gap:24}}>
      {/* Recent appointments */}
      <div style={{background:"#fff",borderRadius:8,padding:"24px 28px",boxShadow:"var(--shadow-sm)"}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:18}}>
          <h3 style={{fontFamily:"var(--font-serif)",fontSize:18,fontWeight:600,margin:0,color:"var(--ihb-charcoal)"}}>Recent appointments</h3>
          <a style={{fontSize:11,letterSpacing:".14em",textTransform:"uppercase",color:"var(--ihb-gold-deep)",fontWeight:600,cursor:"pointer"}}>View all →</a>
        </div>
        <table style={{width:"100%",borderCollapse:"collapse",fontFamily:"var(--font-sans)"}}>
          <thead>
            <tr style={{borderBottom:"1px solid var(--border)"}}>
              {["Reference","Client","Service","When","Status",""].map(h=>(
                <th key={h} style={{padding:"10px 8px",textAlign:"left",fontSize:10,letterSpacing:".18em",textTransform:"uppercase",color:"var(--fg-3)",fontWeight:600}}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {[
              ["IHB-…-A47","Ayesha K.","Bridal Makeup","May 12 · 2:00 PM",["confirmed","Confirmed"]],
              ["IHB-…-B12","Sara M.","Hair Color","May 12 · 4:00 PM",["pending","Pending"]],
              ["IHB-…-C03","Bilal A.","Grooming Pkg","May 12 · 5:30 PM",["confirmed","Confirmed"]],
              ["IHB-…-D88","Hina J.","Keratin","May 13 · 11:00 AM",["pending","Pending"]],
              ["IHB-…-E45","Faisal R.","Beard + Cut","May 13 · 1:00 PM",["completed","Completed"]],
              ["IHB-…-F22","Mehwish","Party Makeup","May 13 · 4:00 PM",["cancelled","Cancelled"]],
            ].map((r,i) => {
              const [s, sl] = r[4];
              const colors = {pending:["#FFF6E6","#8a6116"],confirmed:["#EAF3E8","#2F5A2A"],completed:["#E8EEF5","#3A4D66"],cancelled:["#F5E6E6","#7E1C19"]};
              return (
                <tr key={i} style={{borderBottom:"1px solid var(--border)"}}>
                  <td style={{padding:"14px 8px",fontFamily:"var(--font-mono)",fontSize:12,color:"var(--fg-2)"}}>{r[0]}</td>
                  <td style={{padding:"14px 8px",fontSize:13,color:"var(--ihb-charcoal)",fontWeight:500}}>{r[1]}</td>
                  <td style={{padding:"14px 8px",fontSize:13,color:"var(--fg-2)"}}>{r[2]}</td>
                  <td style={{padding:"14px 8px",fontSize:12,color:"var(--fg-2)"}}>{r[3]}</td>
                  <td style={{padding:"14px 8px"}}>
                    <span style={{display:"inline-flex",alignItems:"center",gap:6,padding:"4px 10px",borderRadius:4,fontSize:11,fontWeight:600,background:colors[s][0],color:colors[s][1]}}>
                      <span style={{width:5,height:5,borderRadius:"50%",background:colors[s][1]}}/>{sl}
                    </span>
                  </td>
                  <td style={{padding:"14px 8px",textAlign:"right"}}>
                    <a href="https://wa.me/923435189171" style={{fontSize:11,color:"var(--ihb-gold-deep)",fontWeight:600,letterSpacing:".06em",textDecoration:"none"}}>WhatsApp →</a>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Right column */}
      <div style={{display:"flex",flexDirection:"column",gap:20}}>
        <div style={{background:"var(--ihb-black)",color:"var(--fg-on-dark)",borderRadius:8,padding:"24px 28px"}}>
          <div style={{fontSize:11,letterSpacing:".18em",textTransform:"uppercase",color:"var(--ihb-gold)",marginBottom:14}}>Today's schedule</div>
          {[
            ["10:00","Bilal · Grooming","var(--ihb-charcoal)"],
            ["12:30","Ayesha · Bridal Trial","var(--ihb-pink-deep)"],
            ["02:00","Saira · Mani-Pedi","var(--ihb-gold-deep)"],
            ["04:00","Hina · Keratin","var(--ihb-pink-deep)"],
            ["06:00","Bridal Party (4)","var(--ihb-gold)"],
          ].map(([t,n,c],i)=>(
            <div key={i} style={{display:"flex",alignItems:"center",gap:14,padding:"10px 0",borderTop: i===0?"none":"1px solid var(--border-on-dark)"}}>
              <span style={{fontFamily:"var(--font-mono)",fontSize:11,color:"var(--fg-3)",width:40}}>{t}</span>
              <span style={{width:6,height:6,borderRadius:"50%",background:c}}/>
              <span style={{fontSize:13,color:"var(--ihb-cream)"}}>{n}</span>
            </div>
          ))}
        </div>
        <div style={{background:"#fff",borderRadius:8,padding:"24px 28px",boxShadow:"var(--shadow-sm)"}}>
          <div style={{fontSize:11,letterSpacing:".18em",textTransform:"uppercase",color:"var(--fg-3)",marginBottom:14}}>Active offers</div>
          {[["Bridal Glow Package","12 booked"],["Eid Special","8 booked"],["Gents Combo","21 booked"]].map(([n,b],i)=>(
            <div key={i} style={{display:"flex",justifyContent:"space-between",padding:"10px 0",borderTop:i===0?"none":"1px solid var(--border)"}}>
              <span style={{fontSize:13,color:"var(--ihb-charcoal)",fontWeight:500}}>{n}</span>
              <span style={{fontSize:12,color:"var(--ihb-gold-deep)",fontWeight:600}}>{b}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
);

const AppointmentsTable = () => (
  <div style={{padding:32,background:"var(--ihb-cream-soft)",minHeight:"calc(100vh - 73px)"}}>
    <div style={{display:"flex",gap:8,marginBottom:20}}>
      {["All","Pending","Confirmed","Completed","Cancelled"].map((f,i) => (
        <button key={f} style={{
          padding:"8px 16px",border:`1px solid ${i===0?"var(--ihb-charcoal)":"var(--border-strong)"}`,
          background:i===0?"var(--ihb-charcoal)":"#fff",color:i===0?"var(--ihb-cream)":"var(--fg-2)",
          fontSize:12,fontWeight:500,letterSpacing:".06em",cursor:"pointer",
          fontFamily:"var(--font-sans)",borderRadius:4
        }}>{f}</button>
      ))}
      <div style={{flex:1}}/>
      <button style={{padding:"8px 16px",border:"1px solid var(--border-strong)",background:"#fff",fontSize:12,fontWeight:500,cursor:"pointer",borderRadius:4,fontFamily:"var(--font-sans)"}}>Export CSV</button>
    </div>
    <div style={{background:"#fff",borderRadius:8,boxShadow:"var(--shadow-sm)",overflow:"hidden"}}>
      <table style={{width:"100%",borderCollapse:"collapse",fontFamily:"var(--font-sans)"}}>
        <thead style={{background:"var(--ihb-cream)"}}>
          <tr>
            {["Reference","Client","Phone","Gender","Service","Staff","Date & Time","Status","Actions"].map(h=>(
              <th key={h} style={{padding:"14px 16px",textAlign:"left",fontSize:10,letterSpacing:".18em",textTransform:"uppercase",color:"var(--fg-2)",fontWeight:600}}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {[
            ["IHB-2026-0512-A47","Ayesha Khan","+92 343 5189171","Ladies","Bridal Makeup","Mariam","May 12 · 2:00 PM","confirmed"],
            ["IHB-2026-0512-B12","Sara Malik","+92 332 2245678","Ladies","Hair Color","Naila","May 12 · 4:00 PM","pending"],
            ["IHB-2026-0512-C03","Bilal Ahmad","+92 300 1234567","Gents","Grooming Package","Asif","May 12 · 5:30 PM","confirmed"],
            ["IHB-2026-0513-D88","Hina Javed","+92 311 9876543","Ladies","Keratin Treatment","Mariam","May 13 · 11:00 AM","pending"],
            ["IHB-2026-0513-E45","Faisal Riaz","+92 322 5432109","Gents","Beard + Cut","Asif","May 13 · 1:00 PM","completed"],
            ["IHB-2026-0513-F22","Mehwish T.","+92 345 6677889","Ladies","Party Makeup","Sana","May 13 · 4:00 PM","cancelled"],
          ].map((r,i) => {
            const colors = {pending:["#FFF6E6","#8a6116"],confirmed:["#EAF3E8","#2F5A2A"],completed:["#E8EEF5","#3A4D66"],cancelled:["#F5E6E6","#7E1C19"]};
            const c = colors[r[7]];
            return (
              <tr key={i} style={{borderTop:"1px solid var(--border)"}}>
                <td style={{padding:"14px 16px",fontFamily:"var(--font-mono)",fontSize:11,color:"var(--fg-2)"}}>{r[0]}</td>
                <td style={{padding:"14px 16px",fontSize:13,fontWeight:500,color:"var(--ihb-charcoal)"}}>{r[1]}</td>
                <td style={{padding:"14px 16px",fontSize:12,color:"var(--fg-2)"}}>{r[2]}</td>
                <td style={{padding:"14px 16px",fontSize:12}}>
                  <span style={{padding:"3px 8px",borderRadius:999,background:r[3]==="Ladies"?"var(--ihb-pink-soft)":"var(--ihb-charcoal)",color:r[3]==="Ladies"?"var(--ihb-charcoal)":"var(--ihb-cream)",fontSize:10,fontWeight:600,letterSpacing:".1em",textTransform:"uppercase"}}>{r[3]}</span>
                </td>
                <td style={{padding:"14px 16px",fontSize:13,color:"var(--ihb-charcoal)"}}>{r[4]}</td>
                <td style={{padding:"14px 16px",fontSize:12,color:"var(--fg-2)"}}>{r[5]}</td>
                <td style={{padding:"14px 16px",fontSize:12,color:"var(--fg-2)"}}>{r[6]}</td>
                <td style={{padding:"14px 16px"}}>
                  <span style={{display:"inline-flex",alignItems:"center",gap:6,padding:"4px 10px",borderRadius:4,fontSize:11,fontWeight:600,background:c[0],color:c[1]}}>
                    <span style={{width:5,height:5,borderRadius:"50%",background:c[1]}}/>{r[7].charAt(0).toUpperCase()+r[7].slice(1)}
                  </span>
                </td>
                <td style={{padding:"14px 16px",fontSize:11}}>
                  <a style={{color:"var(--ihb-gold-deep)",fontWeight:600,marginRight:12,cursor:"pointer"}}>Edit</a>
                  <a href="https://wa.me/923435189171" style={{color:"#1F8A4D",fontWeight:600,textDecoration:"none"}}>WA</a>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  </div>
);

const ServicesAdmin = () => (
  <div style={{padding:32,background:"var(--ihb-cream-soft)",minHeight:"calc(100vh - 73px)"}}>
    <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:20}}>
      {[
        {t:"Bridal Makeup",cat:"Ladies · Bridal",p:"PKR 25,000",d:"3 hr",a:true,f:true,c:"var(--ihb-pink-deep)"},
        {t:"Ladies Haircut",cat:"Ladies · Hair",p:"PKR 1,500",d:"45 min",a:true,c:"var(--ihb-pink-deep)"},
        {t:"Hair Color",cat:"Ladies · Color",p:"PKR 6,500",d:"2 hr",a:true,f:true,c:"var(--ihb-pink-deep)"},
        {t:"Keratin Treatment",cat:"Ladies · Treatment",p:"PKR 12,500",d:"2.5 hr",a:true,c:"var(--ihb-pink-deep)"},
        {t:"Gents Haircut",cat:"Gents · Hair",p:"PKR 800",d:"30 min",a:true,c:"var(--ihb-charcoal)"},
        {t:"Beard Styling",cat:"Gents · Beard",p:"PKR 600",d:"30 min",a:true,c:"var(--ihb-charcoal)"},
        {t:"Grooming Package",cat:"Gents · Package",p:"PKR 3,500",d:"90 min",a:true,f:true,c:"var(--ihb-charcoal)"},
        {t:"Facial Glow",cat:"Ladies · Skin",p:"PKR 4,000",d:"60 min",a:false,c:"var(--ihb-pink-deep)"},
        {t:"Manicure & Pedicure",cat:"Ladies · Nails",p:"PKR 2,200",d:"75 min",a:true,c:"var(--ihb-pink-deep)"},
      ].map((s,i)=>(
        <div key={i} style={{background:"#fff",borderRadius:8,padding:22,boxShadow:"var(--shadow-sm)",borderLeft:`3px solid ${s.c}`,opacity:s.a?1:0.6}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:12}}>
            <div>
              <div style={{fontSize:10,letterSpacing:".16em",textTransform:"uppercase",color:"var(--fg-3)",marginBottom:6}}>{s.cat}</div>
              <h3 style={{fontFamily:"var(--font-serif)",fontSize:18,fontWeight:600,margin:0,color:"var(--ihb-charcoal)"}}>{s.t}</h3>
            </div>
            {s.f && <span style={{fontSize:9,padding:"3px 7px",background:"var(--ihb-gold)",color:"var(--ihb-black)",fontWeight:700,letterSpacing:".1em",borderRadius:2}}>FEATURED</span>}
          </div>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",paddingTop:14,borderTop:"1px solid var(--border)"}}>
            <div>
              <span style={{fontFamily:"var(--font-serif)",fontWeight:600,color:"var(--ihb-gold-deep)",fontSize:16}}>{s.p}</span>
              <span style={{fontSize:11,color:"var(--fg-3)",marginLeft:10}}>· {s.d}</span>
            </div>
            <div style={{display:"flex",gap:6,alignItems:"center"}}>
              <label style={{position:"relative",display:"inline-block",width:32,height:18}}>
                <input type="checkbox" defaultChecked={s.a} style={{opacity:0,width:0,height:0}}/>
                <span style={{position:"absolute",inset:0,background:s.a?"var(--ihb-gold-deep)":"var(--border-strong)",borderRadius:999,transition:".2s"}}>
                  <span style={{position:"absolute",height:14,width:14,left:s.a?16:2,top:2,background:"#fff",borderRadius:"50%",transition:".2s"}}/>
                </span>
              </label>
              <button style={{background:"none",border:"none",cursor:"pointer",fontSize:11,color:"var(--fg-2)",fontWeight:600,padding:"4px 8px"}}>Edit</button>
            </div>
          </div>
        </div>
      ))}
    </div>
  </div>
);

Object.assign(window, { Sidebar, Topbar, StatCard, Dashboard, AppointmentsTable, ServicesAdmin });
