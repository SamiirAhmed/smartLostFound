import React, { useState } from 'react';
import api from '../services/api';

function ClaimItemPage() {
  const [form, setForm] = useState({ item_id: '', claim_description: '' });
  const [msg, setMsg] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/api/claim', {
        item_id: Number(form.item_id),
        claim_description: form.claim_description,
      });
      setMsg('Claim submitted successfully.');
      setForm({ item_id: '', claim_description: '' });
    } catch {
      setMsg('Could not submit claim.');
    }
  };

  return (
    <section>
      <div className="page-head"><h1>Claim Item</h1></div>
      <form className="panel-card form-max" onSubmit={submit}>
        {msg && <p>{msg}</p>}
        <input placeholder="Item ID" value={form.item_id} onChange={(e) => setForm({ ...form, item_id: e.target.value })} />
        <textarea placeholder="Why this item is yours" value={form.claim_description} onChange={(e) => setForm({ ...form, claim_description: e.target.value })} />
        <button className="btn" type="submit">Submit Claim</button>
      </form>
    </section>
  );
}

export default ClaimItemPage;