
import React, { useCallback, useEffect, useState } from 'react';
import { fetchAdminStats } from '../lib/adminDashboard';
import './AdminOverview.css';

const LABELS = {
  mk: {
    title: 'Преглед на платформата',
    total: 'Вкупно огласи',
    pending: 'На чекање',
    published: 'Објавени',
    rejected: 'Одбиени',
    users: 'Корисници',
    agencies: 'Агенции',
    refresh: 'Освежи',
    loading: 'Се вчитува...',
    error: 'Не може да се вчитаат статистиките.',
  },
  sq: {
    title: 'Pasqyra e platformës',
    total: 'Njoftime gjithsej',
    pending: 'Në pritje',
    published: 'Të publikuara',
    rejected: 'Të refuzuara',
    users: 'Përdorues',
    agencies: 'Agjenci',
    refresh: 'Rifresko',
    loading: 'Duke u ngarkuar...',
    error: 'Statistikat nuk mund të ngarkohen.',
  },
  en: {
    title: 'Platform Overview',
    total: 'Total Listings',
    pending: 'Pending',
    published: 'Published',
    rejected: 'Rejected',
    users: 'Users',
    agencies: 'Agencies',
    refresh: 'Refresh',
    loading: 'Loading...',
    error: 'Could not load statistics.',
  },
  ar: {
    title: 'نظرة عامة على المنصة',
    total: 'إجمالي العقارات',
    pending: 'بانتظار المراجعة',
    published: 'العقارات المنشورة',
    rejected: 'العقارات المرفوضة',
    users: 'المستخدمون',
    agencies: 'الوكالات',
    refresh: 'تحديث',
    loading: 'جارٍ تحميل الإحصائيات...',
    error: 'تعذّر تحميل الإحصائيات.',
  },
};

const CARDS = [
  { key: 'totalListings', label: 'total', icon: '🏠', color: 'navy' },
  { key: 'pendingListings', label: 'pending', icon: '⏳', color: 'gold' },
  { key: 'publishedListings', label: 'published', icon: '✓', color: 'green' },
  { key: 'rejectedListings', label: 'rejected', icon: '✕', color: 'red' },
  { key: 'totalUsers', label: 'users', icon: '👥', color: 'blue' },
  { key: 'totalAgencies', label: 'agencies', icon: '🏢', color: 'purple' },
];

function AdminOverview({ lang = 'mk' }) {
  const t = LABELS[lang] || LABELS.en;

  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadStats = useCallback(async () => {
    setLoading(true);
    setError('');

    const result = await fetchAdminStats();

    if (result.ok) {
      setStats(result.stats);
    } else {
      setError(result.message || t.error);
    }

    setLoading(false);
  }, [t.error]);

  useEffect(() => {
    loadStats();
  }, [loadStats]);

  return (
    <section
      className="admin-overview"
      dir={lang === 'ar' ? 'rtl' : 'ltr'}
    >
      <div className="admin-overview-header">
        <div>
          <span className="admin-eyebrow">PROPERTA / SUPER ADMIN</span>
          <h2>{t.title}</h2>
        </div>

        <button
          type="button"
          className="admin-refresh"
          onClick={loadStats}
          disabled={loading}
        >
          {t.refresh}
        </button>
      </div>

      {loading ? (
        <div className="admin-overview-message">{t.loading}</div>
      ) : error ? (
        <div className="admin-overview-error">{error}</div>
      ) : (
        <div className="admin-overview-grid">
          {CARDS.map((card) => (
            <article
              className={`admin-stat-card ${card.color}`}
              key={card.key}
            >
              <div className="admin-stat-icon">{card.icon}</div>
              <div className="admin-stat-value">
                {stats?.[card.key] ?? 0}
              </div>
              <div className="admin-stat-label">{t[card.label]}</div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

export default AdminOverview;
