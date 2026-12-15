import { useState } from 'react';
import Modal from './Modal';
import { Info } from 'lucide-react';

export default function SignInModal({ t, onClose }) {
  const [mode, setMode] = useState('in');
  const [notice, setNotice] = useState('');

  const submit = (e) => {
    e.preventDefault();
    setNotice('sent');
  };

  const up = mode === 'up';
  const u = t.auth;

  return (
    <Modal title={up ? u.signup : u.signin} onClose={onClose}>
      <form className="form" onSubmit={submit} noValidate>
        {up && (
          <label className="field">
            <span className="field-label">{u.name}</span>
            <input type="text" autoComplete="name" />
          </label>
        )}
        <label className="field">
          <span className="field-label">{u.email}</span>
          <input type="email" required autoComplete="email" dir="ltr" />
        </label>
        <label className="field">
          <span className="field-label">{u.password}</span>
          <input
            type="password"
            required
            minLength={6}
            autoComplete={up ? 'new-password' : 'current-password'}
            dir="ltr"
          />
        </label>

        {notice === 'sent' && (
          <p className="form-notice">
            <Info size={16} strokeWidth={2.2} />
            {u.comingSoon}
          </p>
        )}

        <button type="submit" className="btn btn-gold form-submit">
          {up ? u.create : u.signin}
        </button>

        <p className="form-swap">
          {up ? u.hasAccount : u.noAccount}{' '}
          <button type="button" className="link-btn" onClick={() => { setMode(up ? 'in' : 'up'); setNotice(''); }}>
            {up ? u.signin : u.signup}
          </button>
        </p>
      </form>
    </Modal>
  );
}
