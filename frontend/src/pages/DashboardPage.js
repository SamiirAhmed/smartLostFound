import React, { useEffect, useMemo, useState } from 'react';
import ItemCard from '../components/ItemCard';
import Icon from '../components/Icon';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

function DashboardPage() {
  const { user } = useAuth();
  const [items, setItems] = useState([]);
  const [claims, setClaims] = useState([]);
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    if (!user) return;
    Promise.all([
      api.get('/api/items'),
      api.get('/api/claims'),
      api.get('/api/messages'),
    ])
      .then(([itemsRes, claimsRes, messagesRes]) => {
        setItems(itemsRes.data);
        setClaims(claimsRes.data);
        setMessages(messagesRes.data);
      })
      .catch(() => {
        setItems([]);
        setClaims([]);
        setMessages([]);
      });
  }, [user]);

  const lostCount = items.filter((i) => i.item_status === 'lost').length;
  const foundCount = items.filter((i) => i.item_status === 'found').length;
  const pendingClaims = claims.filter((c) => c.claim_status === 'pending').length;

  const stats = [
    { label: 'Total Lost Items', value: lostCount, icon: 'lost' },
    { label: 'Total Found Items', value: foundCount, icon: 'found' },
    { label: 'Claims', value: claims.length, icon: 'file' },
    { label: 'Messages', value: messages.length, icon: 'message' },
  ];

  const statusChart = useMemo(() => {
    const total = Math.max(lostCount + foundCount, 1);
    const lostPct = Math.round((lostCount / total) * 100);
    return { lostPct, foundPct: 100 - lostPct };
  }, [lostCount, foundCount]);

  const topLocations = useMemo(() => {
    const map = new Map();
    items.forEach((item) => {
      const key = item.location_name || 'Unknown';
      map.set(key, (map.get(key) || 0) + 1);
    });
    return [...map.entries()].sort((a, b) => b[1] - a[1]).slice(0, 5);
  }, [items]);

  return (
    <section>
      <div className="page-head dashboard-head-3d">
        <h1>Dashboard</h1>
        <p>Welcome back, {user?.full_name}. Here is your system overview.</p>
      </div>

      <div className="stats-grid">
        {stats.map((stat) => (
          <article className="stat-card stat-card-3d" key={stat.label}>
            <span className="stat-icon"><Icon name={stat.icon} /></span>
            <div>
              <p>{stat.label}</p>
              <h3>{stat.value}</h3>
            </div>
          </article>
        ))}
      </div>

      <div className="dashboard-panels">
        <article className="panel-card chart-card panel-card-3d">
          <h3>Item Status Ratio</h3>
          <div className="donut-wrap">
            <div
              className="donut-chart"
              style={{ background: `conic-gradient(#2563EB 0 ${statusChart.lostPct}%, #F59E0B ${statusChart.lostPct}% 100%)` }}
            >
              <span>{statusChart.lostPct}%</span>
            </div>
            <div className="chart-legend">
              <p><span className="dot dot-blue" /> Lost: {lostCount}</p>
              <p><span className="dot dot-orange" /> Found: {foundCount}</p>
              <p><span className="dot dot-muted" /> Pending Claims: {pendingClaims}</p>
            </div>
          </div>
        </article>

        <article className="panel-card chart-card panel-card-3d">
          <h3>Top Locations</h3>
          <div className="bar-chart">
            {topLocations.length === 0 && <p>No item data yet.</p>}
            {topLocations.map(([name, count]) => {
              const width = Math.max(12, Math.round((count / Math.max(topLocations[0][1], 1)) * 100));
              return (
                <div key={name} className="bar-row">
                  <label>{name}</label>
                  <div className="bar-track">
                    <div className="bar-fill" style={{ width: `${width}%` }} />
                  </div>
                  <span>{count}</span>
                </div>
              );
            })}
          </div>
        </article>
      </div>

      <div className="section-head">
        <h2>Recent Items</h2>
      </div>
      <div className="items-grid">
        {items.slice(0, 6).map((item) => <ItemCard key={item.item_id} item={item} />)}
      </div>
    </section>
  );
}

export default DashboardPage;