import React from 'react';

function MessageBox({ messages }) {
  return (
    <div>
      <h3>Conversation History</h3>
      <div className="message-list">
        {messages.length === 0 && <p>No messages yet.</p>}
        {messages.map((msg) => (
          <div key={msg.message_id} className="message-item">
            <p><strong>{msg.sender_name}</strong> to <strong>{msg.receiver_name}</strong></p>
            <p>{msg.message}</p>
            <small>{new Date(msg.sent_at).toLocaleString()}</small>
          </div>
        ))}
      </div>
    </div>
  );
}

export default MessageBox;