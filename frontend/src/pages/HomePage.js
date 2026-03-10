import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import ItemCard from '../components/ItemCard';
import Icon from '../components/Icon';
import api from '../services/api';

function HomePage() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    api.get('/api/items').then((res) => setItems(res.data.slice(0, 6))).catch(() => setItems([]));
  }, []);

  return (
    <section>
      <div className="hero hero-modern">
        <div>
          <p className="hero-kicker">Community Recovery Platform</p>
          <h1>Smart Lost & Found System</h1>
          <p>
            A secure and fast way to report lost belongings, publish found items,
            and reconnect people with what matters.
          </p>
          <div className="hero-actions">
            <Link className="btn" to="/report-lost">Report Lost Item</Link>
            <Link className="btn btn-secondary" to="/search?status=found">Search Found Items</Link>
          </div>
        </div>
        <div className="hero-panel">
          <h3>Why it works</h3>
          <ul>
            <li><Icon name="check" /> Verified reports and staff support</li>
            <li><Icon name="check" /> Real-time claim and message flow</li>
            <li><Icon name="check" /> Built for mobile and desktop</li>
          </ul>
        </div>
      </div>

      <section className="feature-grid">
        <article className="feature-card"><Icon name="report" /><h3>Fast Reporting</h3><p>Submit lost or found reports in minutes with image upload.</p></article>
        <article className="feature-card"><Icon name="search" /><h3>Smart Search</h3><p>Filter items by status, name, and location instantly.</p></article>
        <article className="feature-card"><Icon name="message" /><h3>Secure Messaging</h3><p>Connect with users and staff directly from dashboard.</p></article>
      </section>

      <div className="section-head">
        <h2>Recent Reports</h2>
        <Link to="/search" className="btn btn-secondary">View All</Link>
      </div>
      <div className="items-grid">
        {items.map((item) => <ItemCard key={item.item_id} item={item} />)}
      </div>
    </section>
  );
}

export default HomePage;