import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import api, { API_ROOT } from '../services/api';

function ItemDetailsPage() {
  const { id } = useParams();
  const [item, setItem] = useState(null);

  useEffect(() => {
    api.get(`/api/items/${id}`).then((res) => setItem(res.data)).catch(() => setItem(null));
  }, [id]);

  if (!item) return <p>Loading item details...</p>;

  return (
    <section className="panel-card detail-card">
      <h2>{item.item_name}</h2>
      <p>{item.description}</p>
      <div className="detail-meta">
        <p><strong>Status:</strong> {item.item_status}</p>
        <p><strong>Category:</strong> {item.category_name}</p>
        <p><strong>Location:</strong> {item.location_name}</p>
        <p><strong>Reported By:</strong> {item.full_name}</p>
      </div>
      <div className="items-grid">
        {(item.images || []).map((img) => (
          <img key={img.image_id} src={`${API_ROOT}/${img.image_path}`} alt="Item" className="item-image" />
        ))}
      </div>
    </section>
  );
}

export default ItemDetailsPage;