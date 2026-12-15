import { useEffect, useState } from 'react';
import { supabase, isConfigured } from '../lib/supabase';
import { translations } from '../i18n';

function ConnectionStatus({ lang }) {
  const [state, setState] = useState('checking'); // 'checking' | 'ok' | 'fail' | 'config'

  useEffect(() => {
    if (!isConfigured) {
      setState('config');
      return;
    }
    if (!supabase) {
      setState('config');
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
    <div className={`conn-badge conn-${state}`} role="status" aria-live="polite" title={state === 'config' ? t.configHint : undefined}>
      <span className="conn-dot" />
      {state === 'checking' && t.checking}
      {state === 'ok' && t.connected}
      {state === 'fail' && t.failed}
      {state === 'config' && t.config}
    </div>
  );
}

export default ConnectionStatus;
