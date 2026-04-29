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
    ["settings","Settings","settings"]
  ];
  return (
    <aside style={{
      width:240, background:"var(--ihb-black)", color:"var(--fg-on-dark)",
      height:"100vh", position:"fixed", left:0, top:0,
      display:"flex", flexDirection:"column", padding:"20px 0",
      borderRight:"1px solid var(--border-on-dark)"
    }}>
      <div style={{padding:"0 24px 24px",borderBottom:"1px solid var(--border-on-dark)"}}>
        <div style={{display:"flex",alignItems:"center",gap:10}}>
          <img src="../../assets/monogram.svg" width="36" height="36" style={{borderRadius:4}}/>
          <div style={{lineHeight:1.1}}>
            <div style={{fontFamily:"var(--font-display)",fontSize:14,letterSpacing:2,color:"var(--ihb-cream)"}}>IHB ADMIN</div>
            <div style={{fontFamily:"var(--font-serif-2)",fontStyle:"italic",fontSize:11,color:"var(--ihb-gold)"}}>Hair Beauty Parlor</div>
          </div>
        </div>
      </div>
      <nav style={{flex:1,padding:"16px 12px",display:"flex",flexDirection:"column",gap:2}}>
        {items.map(([k,l,icon])=>(
          <a key={k} onClick={()=>onNav&&onNav(k)} style={{
            display:"flex",alignItems:"center",gap:12,padding:"11px 14px",
            cursor:"pointer",borderRadius:4,fontSize:13,fontWeight:500,
            color: active===k ? "var(--ihb-cream)" : "var(--fg-on-dark-2)",
            background: active===k ? "rgba(201,169,106,0.12)" : "transparent",
            borderLeft: active===k ? "2px solid var(--ihb-gold)" : "2px solid transparent",
            paddingLeft: active===k ? 12 : 14
          }}>
            <AdminIcon name={icon} size={16}/> {l}
          </a>
        ))}
      </nav>
      <div style={{padding:"16px 24px",borderTop:"1px solid var(--border-on-dark)"}}>
        <div style={{display:"flex",alignItems:"center",gap:10}}>
          <div style={{width:32,height:32,borderRadius:"50%",background:"linear-gradient(135deg,#C9A96A,#A6864A)",display:"flex",alignItems:"center",justifyContent:"center",color:"var(--ihb-black)",fontWeight:700,fontSize:12}}>A</div>
          <div style={{flex:1,lineHeight:1.2}}>
            <div style={{fontSize:12,color:"var(--ihb-cream)",fontWeight:600}}>Admin</div>
            <div style={{fontSize:10,color:"var(--fg-3)"}}>admin@…beauty.com</div>
          </div>
        </div>
      </div>
    </aside>
  );
};

const AdminIcon = ({name,size=16}) => {
  const paths = {
    grid: <><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></>,
    calendar: <><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></>,
    scissors: <><circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><line x1="20" y1="4" x2="8.12" y2="15.88"/><line x1="14.47" y1="14.48" x2="20" y2="20"/><line x1="8.12" y1="8.12" x2="12" y2="12"/></>,
    sparkles: <path d="M12 3l1.9 4.6L18.5 9.5l-4.6 1.9L12 16l-1.9-4.6L5.5 9.5l4.6-1.9z"/>,
    users: <><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></>,
    image: <><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></>,
    star: <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>,
    mail: <><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></>,
    settings: <><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/></>,
  };
  return <svg width={size} height={size} viewBox="0 0 24 24" fill={name==="star"?"currentColor":"none"} stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">{paths[name]}</svg>;
};

const AdminTopbar = ({title}) => (
  <div style={{
    height:64, background:"#fff", borderBottom:"1px solid var(--border)",
    display:"flex",alignItems:"center",justifyContent:"space-between",
    padding:"0 32px",position:"sticky",top:0,zIndex:10
  }}>
    <h1 style={{fontFamily:"var(--font-serif)",fontSize:22,fontWeight:600,margin:0,color:"var(--ihb-charcoal)"}}>{title}</h1>
    <div style={{display:"flex",alignItems:"center",gap:14}}>
      <button style={{background:"transparent",border:"1px solid var(--border-strong)",padding:"8px 16px",fontSize:12,color:"var(--fg-2)",borderRadius:4,cursor:"pointer",fontFamily:"var(--font-sans)"}}>Export CSV</button>
      <button style={{background:"var(--ihb-black)",color:"var(--ihb-cream)",border:"none",padding:"8px 18px",fontSize:12,fontWeight:600,letterSpacing:".1em",textTransform:"uppercase",cursor:"pointer",borderRadius:4,fontFamily:"var(--font-sans)"}}>+ New</button>
    </div>
  </div>
);

Object.assign(window, { AdminSidebar, AdminTopbar, AdminIcon });
