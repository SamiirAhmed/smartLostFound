import React from 'react';
import { Link } from 'react-router-dom';
import { API_ROOT } from '../services/api';

function ItemCard({ item }) {
  const statusClass = item.item_status === 'lost' ? 'lost' : 'found';
  const image = item.image_path ? `${API_ROOT}/${item.image_path}` : null;

  return (
    <article className="item-card">
      <div className="item-media">
        {image ? <img src={image} alt={item.item_name} /> : <div className="item-placeholder">No Image</div>}
      </div>

      <div className="item-content">
        <div className={`item-status ${statusClass}`}>{item.item_status?.toUpperCase()}</div>
        <h3>{item.item_name}</h3>
        <p>{item.description || 'No description provided.'}</p>
        <p className="meta"><strong>Location:</strong> {item.location_name}</p>
        <Link className="btn" to={`/items/${item.item_id}`}>View Details</Link>
      </div>
    </article>
  );
}

export default ItemCard;