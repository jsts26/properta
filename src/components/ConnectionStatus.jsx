import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { translations } from '../i18n';

function ConnectionStatus({ lang }) {
  const [state, setState] = useState('checking'); // 'checking' | 'ok' | 'fail'

  useEffect(() => {
    if (!supabase) {
      setState('fail');
      return;
    }
    let alive = true;
    supabase.auth
      .getSession()
      .then(({ error }) => alive && setState(error ? 'fail' : 'ok'))
      .catch(() => alive && setState('fail'));
    return () => { alive = false; };
  }, []);

  const t = translations[lang].conn;

  return (
    <div className={`conn-badge conn-${state}`} role="status" aria-live="polite">
      <span className="conn-dot" />
      {state === 'checking' && t.checking}
      {state === 'ok' && t.connected}
      {state === 'fail' && t.failed}
    </div>
  );
}

export default ConnectionStatus;
