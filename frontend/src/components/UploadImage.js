import React from 'react';

function UploadImage({ onChange }) {
  return (
    <div className="upload-field">
      <label className="input-label">Item Image</label>
      <input type="file" accept="image/*" onChange={(e) => onChange(e.target.files[0])} />
    </div>
  );
}

export default UploadImage;