import { Link } from "react-router-dom";
import { useState } from "react";

export default function LoginPage() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);

    // simulate async login then show an error
    setTimeout(() => {
      setLoading(false);
      setError("We ran into a problem. Please try again later.");
    }, 2000);
  }

  return (
    <div style={{minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Arial, Helvetica, sans-serif'}}>
      <div style={{width: '100%', maxWidth: 420, padding: 32, background: '#fff', borderRadius: 12, border: '1px solid #e5e5e5'}}>
        <h2 style={{marginTop:0, textAlign: 'center'}}>Log in</h2>
        <form onSubmit={handleSubmit} style={{display: 'flex', flexDirection: 'column', gap: 12}}>
          <input disabled={loading} type="email" placeholder="Email address" style={{height:48, padding:'0 12px', borderRadius:8, border:'1px solid #ddd'}} />
          <input disabled={loading} type="password" placeholder="Password" style={{height:48, padding:'0 12px', borderRadius:8, border:'1px solid #ddd'}} />
          <button disabled={loading} style={{height:48, borderRadius:8, background:'#1877F2', color:'#fff', border:'none', fontWeight:600}}>
            {loading ? 'Logging in...' : 'Log in'}
          </button>
        </form>

        {error && (
          <div style={{marginTop:16, padding:12, borderRadius:8, background:'#fff3f3', color:'#cc0000', border:'1px solid #f0c0c0'}}>
            {error}
          </div>
        )}

        <p style={{textAlign:'center', marginTop:16}}>Don't have an account? <Link to="/">Sign up</Link></p>
      </div>
    </div>
  );
}
