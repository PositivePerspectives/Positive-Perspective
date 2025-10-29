import React, { useState } from 'react';

export default function App(){
  const [form, setForm] = useState({ name:'', email:'', type:'Online', date:'', message:'' });
  const [sent, setSent] = useState(false);
  const [comments, setComments] = useState(() => JSON.parse(localStorage.getItem('pp_comments')||'[]'));

  const handleChange = e=> setForm({...form, [e.target.name]: e.target.value});

  const handleSubmit = async (e) => {
    e.preventDefault();
    // send to server api
    try{
      const res = await fetch('/api/bookings', {
        method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(form)
      });
      if(res.ok){ setSent(true); setForm({ name:'', email:'', type:'Online', date:'', message:'' }); }
      else alert('Failed to send booking.');
    }catch(err){ console.error(err); alert('Error sending booking.'); }
  };

  const postComment = (e)=>{
    e.preventDefault();
    const t = e.target.comment.value.trim();
    if(!t) return;
    const updated = [...comments, t];
    setComments(updated);
    localStorage.setItem('pp_comments', JSON.stringify(updated));
    e.target.reset();
  };

  return (
    <div>
      <header className="header">
        <h1>Positive Perspective</h1>
        <p style={{marginTop:6}}>Because every perspective matters — especially your mental health</p>
      </header>

      <div className="container">
        <section className="card" style={{marginBottom:16}}>
          <h2>Restorative experiences for the modern Ghanaian worker</h2>
          <p>We provide culturally-informed, hospitality-grade restorative mental health experiences online, in-person, or hybrid.</p>
        </section>

        <section className="card" style={{marginBottom:16}}>
          <h3>Book a Session</h3>
          <form onSubmit={handleSubmit} style={{marginTop:12}}>
            <input className="input" name="name" placeholder="Full name" value={form.name} onChange={handleChange} required style={{marginBottom:8}} />
            <input className="input" name="email" placeholder="Email" value={form.email} onChange={handleChange} required style={{marginBottom:8}} />
            <select className="input" name="type" value={form.type} onChange={handleChange} style={{marginBottom:8}}>
              <option>Online</option><option>Face-to-Face</option><option>Hybrid</option>
            </select>
            <input className="input" name="date" type="date" value={form.date} onChange={handleChange} required style={{marginBottom:8}} />
            <textarea className="input" name="message" placeholder="Anything you'd like us to know..." value={form.message} onChange={handleChange} style={{height:100, marginBottom:8}} />
            <div style={{display:'flex', gap:10}}>
              <button className="button" type="submit">Send Booking</button>
              <div style={{alignSelf:'center', color:'#7B8A80'}}>{sent ? 'Booking sent — we will contact you.' : ''}</div>
            </div>
          </form>
        </section>

        <section className="card" style={{marginBottom:16}}>
          <h3>Chat</h3>
          <p>Use the chat widget at the bottom-right to speak with us. (Crisp placeholder)</p>
        </section>

        <section className="card" style={{marginBottom:16}}>
          <h3>Community Comments</h3>
          <form onSubmit={postComment} style={{marginTop:8}}>
            <textarea name="comment" className="input" placeholder="Share a supportive note..." required style={{height:80}}></textarea>
            <button className="button" style={{marginTop:8}}>Post</button>
          </form>
          <div style={{marginTop:12}}>
            {comments.length===0 ? <p>No comments yet — be the first.</p> : comments.map((c,i)=>(<div key={i} style={{padding:8, background:'#fff', borderRadius:8, marginBottom:8}}>{c}</div>))}
          </div>
        </section>
      </div>

      <footer className="footer">
        <div>📍 Accra, Ghana • 📧 info@positiveperspectivesac.com • ☎️ 0549608354</div>
        <div style={{marginTop:8, fontSize:12}}>Developed by Positive Perspective Team</div>
      </footer>
    </div>
  );
}
