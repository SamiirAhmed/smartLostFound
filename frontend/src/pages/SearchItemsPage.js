import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import ItemCard from '../components/ItemCard';
import SearchBar from '../components/SearchBar';
import api from '../services/api';

function SearchItemsPage() {
  const [params, setParams] = useSearchParams();
  const [query, setQuery] = useState(params.get('q') || '');
  const [status, setStatus] = useState(params.get('status') || '');
  const [items, setItems] = useState([]);

  const loadItems = async (nextQuery = query, nextStatus = status) => {
    const res = await api.get(`/api/items?q=${encodeURIComponent(nextQuery)}&status=${nextStatus}`);
    setItems(res.data);
  };

  useEffect(() => {
    const q = params.get('q') || '';
    const s = params.get('status') || '';
    setQuery(q);
    setStatus(s);
    loadItems(q, s);
  }, [params]);

  const search = () => {
    const next = {};
    if (query) next.q = query;
    if (status) next.status = status;
    setParams(next);
  };

  return (
    <section>
      <div className="page-head">
        <h1>Search Items</h1>
        <p>Find lost or found items with filters.</p>
      </div>

      <div className="panel-card">
        <SearchBar value={query} onChange={setQuery} onSearch={search} />
        <select value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="">All Status</option>
          <option value="lost">Lost</option>
          <option value="found">Found</option>
        </select>
      </div>

      <div className="items-grid">
        {items.map((item) => <ItemCard key={item.item_id} item={item} />)}
      </div>
    </section>
  );
}

export default SearchItemsPage;