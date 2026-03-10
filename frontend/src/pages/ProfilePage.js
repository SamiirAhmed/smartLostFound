import React, { useEffect, useState } from 'react';
import { API_ROOT } from '../services/api';
import { useAuth } from '../context/AuthContext';

function ProfilePage() {
  const { user, updateProfile } = useAuth();
  const [form, setForm] = useState({ full_name: '', email: '', phone: '' });
  const [profileImage, setProfileImage] = useState(null);
  const [msg, setMsg] = useState('');

  useEffect(() => {
    if (!user) return;
    setForm({
      full_name: user.full_name || '',
      email: user.email || '',
      phone: user.phone || '',
    });
  }, [user]);

  const submit = async (e) => {
    e.preventDefault();
    setMsg('');
    try {
      const fd = new FormData();
      fd.append('full_name', form.full_name);
      fd.append('email', form.email);
      fd.append('phone', form.phone);
      if (profileImage) fd.append('profile_image', profileImage);
      await updateProfile(fd);
      setMsg('Profile updated successfully.');
    } catch {
      setMsg('Could not update profile.');
    }
  };

  const avatar = user?.profile_image ? `${API_ROOT}/${user.profile_image}` : null;

  return (
    <section>
      <div className="page-head dashboard-head-3d">
        <h1>Profile</h1>
        <p>Manage your account information and profile photo.</p>
      </div>

      <form className="panel-card profile-card panel-card-3d" onSubmit={submit}>
        <div className="profile-preview">
          {avatar ? <img src={avatar} alt="profile" className="avatar-lg" /> : <span className="avatar-placeholder avatar-lg">{(user?.full_name || 'U').charAt(0)}</span>}
          <div>
            <p><strong>{user?.role_name}</strong></p>
            <small>Upload profile image and update your account details.</small>
          </div>
        </div>

        <div className="grid-2">
          <div>
            <label>Full Name</label>
            <input value={form.full_name} onChange={(e) => setForm({ ...form, full_name: e.target.value })} />
          </div>
          <div>
            <label>Email</label>
            <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
          </div>
          <div>
            <label>Phone</label>
            <input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
          </div>
          <div>
            <label>Profile Image</label>
            <input type="file" accept="image/*" onChange={(e) => setProfileImage(e.target.files?.[0] || null)} />
          </div>
        </div>

        {msg && <p className={msg.includes('successfully') ? 'success' : 'error'}>{msg}</p>}
        <button type="submit" className="btn">Save Profile</button>
      </form>
    </section>
  );
}

export default ProfilePage;