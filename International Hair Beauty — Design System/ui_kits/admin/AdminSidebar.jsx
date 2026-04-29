// Admin sidebar
const AdminSidebar = ({ active, onNav }) => {
  const items = [
    ["overview","Overview","grid"],
    ["appointments","Appointments","calendar"],
    ["services","Services","scissors"],
    ["offers","Offers","sparkles"],
    ["staff","Staff","users"],
    ["gallery","Gallery","image"],
    ["testimonials","Testimonials","star"],
    ["messages","Messages","mail"],
    ["settings","Settings","sliders"]
  ];
  const iconPath = (n) => ({
    grid: <><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/></>,
    calendar: <><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></>,
    scissors: <><circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><line x1="20" y1="4" x2="8.12" y2="15.88"/><line x1="14.47" y1="14.48" x2="20" y2="20"/><line x1="8.12" y1="8.12" x2="12" y2="12"/></>,
    sparkles: <path d="M12 3l1.9 4.6L18.5 9.5l-4.6 1.9L12 16l-1.9-4.6L5.5 9.5l4.6-1.9z"/>,
    users: <><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></>,
    image: <><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></>,
    star: <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>,
    mail: <><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></>,
    sliders: <><line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><line x1="1" y1="14" x2="7" y2="14"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="17" y1="16" x2="23" y2="16"/></>,
  })[n];
  return (
    <aside style={{
      width:240, background:"var(--ihb-black)", color:"var(--fg-on-dark)",
      display:"flex", flexDirection:"column", height:"100vh",
      position:"sticky", top:0, padding:"24px 0"
    }}>
      <div style={{padding:"0 24px 28px",borderBottom:"1px solid var(--border-on-dark)",marginBottom:20,display:"flex",alignItems:"center",gap:10}}>
        <img src="../../assets/monogram.svg" width="36" height="36"/>
        <div style={{lineHeight:1.1}}>
          <div style={{fontFamily:"var(--font-display)",fontSize:14,letterSpacing:2,color:"var(--ihb-cream)"}}>IHB ADMIN</div>
          <div style={{fontFamily:"var(--font-serif-2)",fontStyle:"italic",fontSize:11,color:"var(--ihb-gold-soft)"}}>Parlor manager</div>
        </div>
      </div>
      <nav style={{flex:1,padding:"0 12px"}}>
        {items.map(([k,l,ic]) => (
          <button key={k} onClick={()=>onNav&&onNav(k)} style={{
            display:"flex",alignItems:"center",gap:12,width:"100%",
            padding:"11px 14px",background: active===k?"rgba(201,169,106,0.12)":"transparent",
            border:"none",color: active===k?"var(--ihb-gold)":"var(--fg-on-dark-2)",
            fontSize:13,fontFamily:"var(--font-sans)",fontWeight:500,
            cursor:"pointer",borderRadius:6,marginBottom:2,
            borderLeft: active===k?"2px solid var(--ihb-gold)":"2px solid transparent"
          }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              {iconPath(ic)}
            </svg>
            {l}
          </button>
        ))}
      </nav>
      <div style={{padding:"16px 24px",borderTop:"1px solid var(--border-on-dark)",display:"flex",alignItems:"center",gap:10}}>
        <div style={{width:32,height:32,borderRadius:"50%",background:"linear-gradient(135deg,#C9A96A,#A6864A)",display:"flex",alignItems:"center",justifyContent:"center",color:"#0B0B0C",fontWeight:600,fontSize:12}}>SR</div>
        <div style={{fontSize:12,flex:1}}>
          <div style={{color:"var(--ihb-cream)",fontWeight:600}}>Saira (Admin)</div>
          <div style={{color:"var(--fg-3)",fontSize:11}}>admin@ihb.com</div>
        </div>
      </div>
    </aside>
  );
};
window.AdminSidebar = AdminSidebar;
