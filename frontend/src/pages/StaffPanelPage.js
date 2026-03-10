import React, { useEffect, useState } from 'react';
import api from '../services/api';

function StaffPanelPage() {
  const [items, setItems] = useState([]);

  const load = async () => {
    const res = await api.get('/api/items');
    setItems(res.data);
  };

  useEffect(() => { load(); }, []);

  const verify = async (itemId, status) => {
    await api.post('/api/staff/verify', { item_id: itemId, status });
    load();
  };

  return (
    <section>
      <div className="page-head"><h1>Staff Panel</h1></div>
      <div className="items-grid">
        {items.map((item) => (
          <article className="panel-card" key={item.item_id}>
            <h3>{item.item_name}</h3>
            <p>{item.item_status.toUpperCase()} - {item.location_name}</p>
            <div className="between">
              <button className="btn-small" onClick={() => verify(item.item_id, 'verified')}>Verify</button>
              <button className="btn-small danger" onClick={() => verify(item.item_id, 'rejected')}>Reject</button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default StaffPanelPage;