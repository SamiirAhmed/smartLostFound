import React, { useEffect, useState } from 'react';
import api from '../services/api';

function AdminPanelPage() {
  const [users, setUsers] = useState([]);
  const [claims, setClaims] = useState([]);
  const [logs, setLogs] = useState([]);
  const [categoryName, setCategoryName] = useState('');
  const [location, setLocation] = useState({ location_name: '', description: '' });

  const load = async () => {
    const [u, c, l] = await Promise.all([
      api.get('/api/admin/users'),
      api.get('/api/claims'),
      api.get('/api/admin/logs'),
    ]);
    setUsers(u.data);
    setClaims(c.data);
    setLogs(l.data.slice(0, 15));
  };

  useEffect(() => { load(); }, []);

  const updateClaim = async (claimId, claimStatus) => {
    await api.patch('/api/claims/status', { claim_id: claimId, claim_status: claimStatus });
    load();
  };

  const addCategory = async (e) => {
    e.preventDefault();
    await api.post('/api/admin/categories', { category_name: categoryName });
    setCategoryName('');
  };

  const addLocation = async (e) => {
    e.preventDefault();
    await api.post('/api/admin/locations', location);
    setLocation({ location_name: '', description: '' });
  };

  return (
    <section>
      <div className="page-head"><h1>Admin Panel</h1></div>

      <div className="grid-2">
        <article className="panel-card">
          <h3>Manage Users</h3>
          {users.map((u) => <p key={u.user_id}>{u.full_name} - {u.role_name}</p>)}
        </article>

        <article className="panel-card">
          <h3>Approve Claims</h3>
          {claims.map((c) => (
            <div key={c.claim_id} className="between claim-row">
              <span>{c.item_name} - {c.full_name} ({c.claim_status})</span>
              <div>
                <button className="btn-small" onClick={() => updateClaim(c.claim_id, 'approved')}>Approve</button>
                <button className="btn-small danger" onClick={() => updateClaim(c.claim_id, 'rejected')}>Reject</button>
              </div>
            </div>
          ))}
        </article>
      </div>

      <div className="grid-2">
        <form className="panel-card" onSubmit={addCategory}>
          <h3>Manage Categories</h3>
          <input value={categoryName} placeholder="New category" onChange={(e) => setCategoryName(e.target.value)} />
          <button className="btn" type="submit">Add Category</button>
        </form>

        <form className="panel-card" onSubmit={addLocation}>
          <h3>Manage Locations</h3>
          <input value={location.location_name} placeholder="Location name" onChange={(e) => setLocation({ ...location, location_name: e.target.value })} />
          <textarea value={location.description} placeholder="Description" onChange={(e) => setLocation({ ...location, description: e.target.value })} />
          <button className="btn" type="submit">Add Location</button>
        </form>
      </div>

      <article className="panel-card">
        <h3>Activity Logs</h3>
        {logs.map((l) => <p key={l.log_id}>{l.full_name || 'System'} - {l.action}</p>)}
      </article>
    </section>
  );
}

export default AdminPanelPage;