import { useState } from 'react';
import Modal from './Modal';
import { Info, Loader2 } from 'lucide-react';
import { signInWithPassword, signUp } from '../lib/auth';

export default function SignInModal({ t, onClose }) {
  const [mode, setMode] = useState('in');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [confirm, setConfirm] = useState(false);
  const u = t.auth;

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    setBusy(true);
    try {
      const res =
        mode === 'up'
          ? await signUp({ email, password, name: name.trim() })
          : await signInWithPassword({ email, password });
      if (!res.ok) {
        setError(res.code === 'config' ? u.errConfig : u[`err_${res.code}`] || u.err_generic);
      } else if (res.needsConfirmation) {
        setConfirm(true);
      } else {
        onClose();
      }
    } catch {
      setError(u.err_generic);
    } finally {
      setBusy(false);
    }
  };

  const up = mode === 'up';

  return (
    <Modal title={up ? u.signup : u.signin} onClose={onClose}>
      <form className="form" onSubmit={submit} noValidate>
        {up && (
          <label className="field">
            <span className="field-label">{u.name}</span>
            <input
              type="text"
              autoComplete="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </label>
        )}
        <label className="field">
          <span className="field-label">{u.email}</span>
          <input
            type="email"
            required
            autoComplete="email"
            dir="ltr"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </label>
        <label className="field">
          <span className="field-label">{u.password}</span>
          <input
            type="password"
            required
            minLength={6}
            autoComplete={up ? 'new-password' : 'current-password'}
            dir="ltr"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </label>

        {error && (
          <p className="form-error" role="alert">
            {error}
          </p>
        )}
        {confirm && (
          <p className="form-notice">
            <Info size={16} strokeWidth={2.2} />
            {u.confirmSent}
          </p>
        )}

        <button type="submit" className="btn btn-gold form-submit" disabled={busy}>
          {busy && <Loader2 size={16} className="spin" />}
          {busy ? u.working : up ? u.create : u.signin}
        </button>

        <p className="form-swap">
          {up ? u.hasAccount : u.noAccount}{' '}
          <button
            type="button"
            className="link-btn"
            onClick={() => {
              setMode(up ? 'in' : 'up');
              setError('');
              setConfirm(false);
            }}
          >
            {up ? u.signin : u.signup}
          </button>
        </p>
      </form>
    </Modal>
  );
}
