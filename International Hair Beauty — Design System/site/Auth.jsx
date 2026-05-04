// === Auth Modal — Login / Register / Forgot password ===
// Self-contained: keeps user in localStorage under "ihb_user"

const AUTH_KEY = "ihb_user";

const loadUser = () => {
  try { return JSON.parse(localStorage.getItem(AUTH_KEY) || "null"); } catch { return null; }
};
const saveUser = (u) => { try { localStorage.setItem(AUTH_KEY, JSON.stringify(u)); } catch {} };
const clearUser = () => { try { localStorage.removeItem(AUTH_KEY); } catch {} };

// Lightweight global auth via custom event so components can react
const useAuth = () => {
  const [user, setUser] = React.useState(loadUser);
  React.useEffect(() => {
    const onChange = () => setUser(loadUser());
    window.addEventListener("ihb-auth-change", onChange);
    return () => window.removeEventListener("ihb-auth-change", onChange);
  }, []);
  const login = (u) => { saveUser(u); window.dispatchEvent(new Event("ihb-auth-change")); };
  const logout = () => { clearUser(); window.dispatchEvent(new Event("ihb-auth-change")); };
  return { user, login, logout };
};

const AuthModal = ({ open, mode: initialMode = "login", onClose, onSuccess }) => {
  const [mode, setMode] = React.useState(initialMode); // "login" | "register" | "forgot"
  const [data, setData] = React.useState({ name:"", phone:"", email:"", password:"", confirm:"" });
  const [err, setErr] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const set = (k,v) => setData(d=>({...d,[k]:v}));

  React.useEffect(()=>{ if (open) { setMode(initialMode); setData({name:"",phone:"",email:"",password:"",confirm:""}); setErr(""); } }, [open, initialMode]);

  if (!open) return null;

  // Render to body so position:fixed is viewport-relative, not container-relative
  // (MacWindow / iframe wrappers create new containing blocks).
  const portalTarget = (typeof document !== "undefined") ? document.body : null;

  const submit = (e) => {
    e && e.preventDefault();
    setErr("");
    if (mode === "register") {
      if (!data.name.trim()) return setErr("Please enter your name");
      if (!data.phone.trim()) return setErr("Please enter your phone");
      if (!data.email.trim() || !data.email.includes("@")) return setErr("Please enter a valid email");
      if (data.password.length < 6) return setErr("Password must be at least 6 characters");
      if (data.password !== data.confirm) return setErr("Passwords do not match");
    } else if (mode === "login") {
      if (!data.email.trim()) return setErr("Please enter your email");
      if (!data.password) return setErr("Please enter your password");
    } else if (mode === "forgot") {
      if (!data.email.trim()) return setErr("Please enter your email");
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      if (mode === "forgot") {
        setMode("login");
        setErr("");
        return;
      }
      const user = mode === "register"
        ? { name: data.name, phone: data.phone, email: data.email, joined: new Date().toISOString(), tier: "Cream" }
        : { name: data.email.split("@")[0].replace(/[^a-z]/gi," ").replace(/\b\w/g, c=>c.toUpperCase()) || "Guest", email: data.email, phone:"+92 343 5189171", tier: "Gold", joined: "2024-08-01T00:00:00.000Z" };
      saveUser(user);
      window.dispatchEvent(new Event("ihb-auth-change"));
      onSuccess && onSuccess(user);
    }, 700);
  };

  const titles = {
    login: ["Welcome back", "Sign in to view bookings, gift cards and rewards."],
    register: ["Create account", "Join to track visits, earn loyalty points and book faster."],
    forgot: ["Reset password", "We'll send a reset link to your email."]
  };

  const modal = (
    <div onClick={onClose} style={{
      position:"fixed",inset:0,zIndex:1000,background:"rgba(11,11,12,0.7)",backdropFilter:"blur(4px)",
      display:"flex",alignItems:"center",justifyContent:"center",padding:24,animation:"ihbFadeIn .25s var(--ease-out)"
    }}>
      <style>{`@keyframes ihbFadeIn { from{opacity:0} to{opacity:1} } @keyframes ihbSlideUp { from{opacity:0;transform:translateY(12px)} to{opacity:1;transform:translateY(0)} }`}</style>
      <div onClick={e=>e.stopPropagation()} style={{
        width:"100%",maxWidth:880,background:"var(--ihb-bone)",borderRadius:8,overflow:"hidden",
        boxShadow:"0 30px 80px rgba(0,0,0,0.4)",display:"grid",gridTemplateColumns:"0.9fr 1fr",
        animation:"ihbSlideUp .35s var(--ease-out)"
      }}>
        {/* Editorial side */}
        <div style={{
          background:`linear-gradient(180deg, rgba(11,11,12,0.55), rgba(11,11,12,0.85)), url(${PHOTOS.heroPortrait})`,
          backgroundSize:"cover",backgroundPosition:"center",
          padding:"40px 36px",display:"flex",flexDirection:"column",justifyContent:"space-between",color:"var(--ihb-cream)",
          minHeight:520
        }}>
          <div>
            <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:32}}>
              <div style={{width:36,height:36,borderRadius:"50%",border:"1px solid var(--ihb-gold)",display:"flex",alignItems:"center",justifyContent:"center"}}>
                <span style={{fontFamily:"var(--font-display)",fontSize:13,color:"var(--ihb-gold)",letterSpacing:1}}>IHB</span>
              </div>
              <span style={{fontFamily:"var(--font-display)",fontSize:13,letterSpacing:".22em",color:"var(--ihb-gold)"}}>INTERNATIONAL</span>
            </div>
            <div style={{fontSize:11,letterSpacing:".22em",textTransform:"uppercase",opacity:.85,marginBottom:14}}>For Members</div>
            <div style={{fontFamily:"var(--font-serif)",fontSize:36,fontWeight:500,lineHeight:1.15,marginBottom:14}}>
              The chair<br/>remembers you.
            </div>
            <div style={{fontFamily:"var(--font-serif-2)",fontStyle:"italic",fontSize:18,lineHeight:1.6,opacity:.9,maxWidth:300}}>
              Save your favourite barber, replay last month's cut, redeem points for facials.
            </div>
          </div>
          <div style={{fontSize:11,letterSpacing:".18em",textTransform:"uppercase",opacity:.7}}>Est. 2014 · Muzaffarabad</div>
        </div>

        {/* Form side */}
        <div style={{padding:"40px 44px",position:"relative",overflowY:"auto",maxHeight:"min(90vh, 720px)"}}>
          <button onClick={onClose} style={{
            position:"absolute",top:16,right:16,width:32,height:32,borderRadius:"50%",
            background:"transparent",border:"1px solid var(--border)",cursor:"pointer",
            display:"flex",alignItems:"center",justifyContent:"center"
          }}>
            <Icon name="x" size={14}/>
          </button>

          <div className="ihb-eyebrow" style={{marginBottom:10}}>Account</div>
          <h2 style={{fontFamily:"var(--font-serif)",fontSize:30,fontWeight:500,color:"var(--ihb-charcoal)",margin:"0 0 10px",letterSpacing:"-0.01em"}}>
            {titles[mode][0]}
          </h2>
          <p style={{fontSize:13,color:"var(--fg-2)",margin:"0 0 26px",lineHeight:1.6}}>{titles[mode][1]}</p>

          <form onSubmit={submit}>
            {mode === "register" && (
              <AuthField label="Full name" value={data.name} onChange={v=>set("name",v)} placeholder="Hassan Khan" autoFocus/>
            )}
            {mode === "register" && (
              <AuthField label="Phone / WhatsApp" value={data.phone} onChange={v=>set("phone",v)} placeholder="+92 343 0000000" type="tel"/>
            )}
            <AuthField label="Email" value={data.email} onChange={v=>set("email",v)} placeholder="hassan@example.com" type="email" autoFocus={mode!=="register"}/>
            {mode !== "forgot" && (
              <AuthField label="Password" value={data.password} onChange={v=>set("password",v)} placeholder={mode==="register"?"At least 6 characters":"••••••••"} type="password"/>
            )}
            {mode === "register" && (
              <AuthField label="Confirm password" value={data.confirm} onChange={v=>set("confirm",v)} placeholder="••••••••" type="password"/>
            )}

            {mode === "login" && (
              <div style={{marginTop:-8,marginBottom:18,display:"flex",justifyContent:"flex-end"}}>
                <a onClick={()=>setMode("forgot")} style={{fontSize:12,color:"var(--ihb-gold-deep)",cursor:"pointer",fontWeight:500}}>Forgot password?</a>
              </div>
            )}

            {err && (
              <div style={{padding:"10px 14px",background:"#FBEFEF",border:"1px solid #C9848A",borderRadius:4,fontSize:12,color:"#8B3A3F",marginBottom:14}}>
                {err}
              </div>
            )}

            <button type="submit" disabled={loading} style={{
              width:"100%",padding:"15px 24px",background:"var(--ihb-black)",color:"var(--ihb-gold)",
              border:"none",fontSize:11,fontWeight:600,letterSpacing:".22em",textTransform:"uppercase",
              cursor: loading?"wait":"pointer", borderRadius:0, transition:"all .2s",
              opacity: loading?0.7:1
            }}>
              {loading ? "Please wait…" : mode==="register" ? "Create account" : mode==="forgot" ? "Send reset link" : "Sign in"}
            </button>

            {mode !== "forgot" && (
              <>
                <div style={{display:"flex",alignItems:"center",gap:14,margin:"22px 0",fontSize:11,color:"var(--fg-3)",letterSpacing:".14em",textTransform:"uppercase"}}>
                  <div style={{flex:1,height:1,background:"var(--border)"}}/>
                  <span>Or continue with</span>
                  <div style={{flex:1,height:1,background:"var(--border)"}}/>
                </div>
                <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,marginBottom:22}}>
                  <SocialBtn icon="google" label="Google" onClick={()=>{
                    saveUser({name:"Hassan Khan",email:"hassan@gmail.com",phone:"+92 343 5189171",tier:"Gold",joined:"2024-08-01T00:00:00.000Z"});
                    window.dispatchEvent(new Event("ihb-auth-change"));
                    onSuccess && onSuccess();
                  }}/>
                  <SocialBtn icon="phone" label="WhatsApp" onClick={()=>{
                    saveUser({name:"Hassan Khan",email:"hassan@example.com",phone:"+92 343 5189171",tier:"Gold",joined:"2024-08-01T00:00:00.000Z"});
                    window.dispatchEvent(new Event("ihb-auth-change"));
                    onSuccess && onSuccess();
                  }}/>
                </div>
              </>
            )}

            <div style={{textAlign:"center",fontSize:13,color:"var(--fg-2)"}}>
              {mode === "login" ? (
                <>New to International Hair Beauty? <a onClick={()=>setMode("register")} style={{color:"var(--ihb-gold-deep)",cursor:"pointer",fontWeight:600}}>Create account</a></>
              ) : mode === "register" ? (
                <>Already a member? <a onClick={()=>setMode("login")} style={{color:"var(--ihb-gold-deep)",cursor:"pointer",fontWeight:600}}>Sign in</a></>
              ) : (
                <>Remembered it? <a onClick={()=>setMode("login")} style={{color:"var(--ihb-gold-deep)",cursor:"pointer",fontWeight:600}}>Back to sign in</a></>
              )}
            </div>
          </form>

          {mode === "login" && (
            <div style={{marginTop:24,padding:"14px 16px",background:"var(--ihb-cream)",borderRadius:4,fontSize:12,color:"var(--fg-2)",lineHeight:1.6,display:"flex",gap:10,alignItems:"flex-start"}}>
              <Icon name="sparkles" size={14} color="var(--ihb-gold-deep)"/>
              <div>You don't need an account to book — <a onClick={onClose} style={{color:"var(--ihb-gold-deep)",cursor:"pointer",fontWeight:600}}>continue as guest</a> works fine.</div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
  return portalTarget ? ReactDOM.createPortal(modal, portalTarget) : modal;
};

const AuthField = ({ label, value, onChange, placeholder, type="text", autoFocus }) => (
  <div style={{marginBottom:14}}>
    <label style={{display:"block",fontSize:11,fontWeight:600,letterSpacing:".14em",textTransform:"uppercase",color:"var(--fg-2)",marginBottom:6}}>{label}</label>
    <input
      type={type}
      autoFocus={autoFocus}
      value={value}
      onChange={e=>onChange(e.target.value)}
      placeholder={placeholder}
      style={{
        width:"100%",padding:"13px 14px",border:"1px solid var(--border)",
        background:"#fff",fontSize:14,color:"var(--ihb-charcoal)",fontFamily:"var(--font-sans)",
        borderRadius:4,outline:"none",transition:"border .15s"
      }}
      onFocus={e=>e.target.style.borderColor="var(--ihb-gold-deep)"}
      onBlur={e=>e.target.style.borderColor="var(--border)"}
    />
  </div>
);

const SocialBtn = ({ icon, label, onClick }) => (
  <button type="button" onClick={onClick} style={{
    padding:"12px 14px",background:"#fff",border:"1px solid var(--border)",
    fontSize:12,fontWeight:600,letterSpacing:".06em",cursor:"pointer",
    display:"flex",alignItems:"center",justifyContent:"center",gap:8,color:"var(--ihb-charcoal)",borderRadius:4,
    transition:"all .15s"
  }}
  onMouseEnter={e=>{e.currentTarget.style.borderColor="var(--ihb-charcoal)"}}
  onMouseLeave={e=>{e.currentTarget.style.borderColor="var(--border)"}}>
    <Icon name={icon} size={14}/>
    {label}
  </button>
);

Object.assign(window, { AuthModal, useAuth, loadUser, saveUser, clearUser });
