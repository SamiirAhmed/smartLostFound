import React, { useEffect, useState } from 'react';
import UploadImage from '../components/UploadImage';
import api from '../services/api';

function ReportFoundItemPage() {
  const [meta, setMeta] = useState({ categories: [], locations: [] });
  const [image, setImage] = useState(null);
  const [msg, setMsg] = useState('');
  const [form, setForm] = useState({ category_id: '', item_name: '', description: '', location_id: '' });

  useEffect(() => {
    api.get('/api/meta').then((res) => setMeta(res.data));
  }, []);

  const submit = async (e) => {
    e.preventDefault();
    const fd = new FormData();
    Object.entries(form).forEach(([k, v]) => fd.append(k, v));
    fd.append('item_status', 'found');
    if (image) fd.append('image', image);

    try {
      await api.post('/api/items', fd, { headers: { 'Content-Type': 'multipart/form-data' } });
      setMsg('Found item reported successfully.');
      setForm({ category_id: '', item_name: '', description: '', location_id: '' });
      setImage(null);
    } catch {
      setMsg('Could not submit report.');
    }
  };

  return (
    <section>
      <div className="page-head"><h1>Report Found Item</h1></div>
      <div className="panel-card form-max">
        {msg && <p>{msg}</p>}
        <form onSubmit={submit}>
          <input placeholder="Item Name" value={form.item_name} onChange={(e) => setForm({ ...form, item_name: e.target.value })} />
          <textarea placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
          <select value={form.category_id} onChange={(e) => setForm({ ...form, category_id: e.target.value })}>
            <option value="">Select Category</option>
            {meta.categories.map((c) => <option key={c.category_id} value={c.category_id}>{c.category_name}</option>)}
          </select>
          <select value={form.location_id} onChange={(e) => setForm({ ...form, location_id: e.target.value })}>
            <option value="">Select Location</option>
            {meta.locations.map((l) => <option key={l.location_id} value={l.location_id}>{l.location_name}</option>)}
          </select>
          <UploadImage onChange={setImage} />
          <button className="btn" type="submit">Submit Found Report</button>
        </form>
      </div>
    </section>
  );
}

export default ReportFoundItemPage;