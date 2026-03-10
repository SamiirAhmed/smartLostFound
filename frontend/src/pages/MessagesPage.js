import React, { useEffect, useState } from 'react';
import MessageBox from '../components/MessageBox';
import api from '../services/api';

function MessagesPage() {
  const [messages, setMessages] = useState([]);
  const [form, setForm] = useState({ receiver_id: '', message: '' });

  const load = async () => {
    const res = await api.get('/api/messages');
    setMessages(res.data);
  };

  useEffect(() => { load(); }, []);

  const send = async (e) => {
    e.preventDefault();
    await api.post('/api/messages', {
      receiver_id: Number(form.receiver_id),
      message: form.message,
    });
    setForm({ receiver_id: '', message: '' });
    load();
  };

  return (
    <section>
      <div className="page-head"><h1>Messages</h1></div>
      <form className="panel-card form-max" onSubmit={send}>
        <input placeholder="Receiver User ID" value={form.receiver_id} onChange={(e) => setForm({ ...form, receiver_id: e.target.value })} />
        <textarea placeholder="Your message" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
        <button className="btn" type="submit">Send</button>
      </form>
      <div className="panel-card">
        <MessageBox messages={messages} />
      </div>
    </section>
  );
}

export default MessagesPage;