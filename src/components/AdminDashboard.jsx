import AdminOverview from './AdminOverview';
import React, { useCallback, useEffect, useState } from 'react';
import {
  fetchAdminListings,
  updateListingStatus,
  updateListing,
  setMainListingImage,
  deleteListingImage,
} from '../lib/adminListings';
import { uploadListingImages } from '../lib/createListing';
import './AdminDashboard.css';

const TABS = ['pending', 'published', 'rejected'];

const LABELS = {
  mk: {
    title: 'Администрација на огласи',
    pending: 'На чекање',
    published: 'Објавени',
    rejected: 'Одбиени',
    approve: 'Одобри и објави',
    reject: 'Одбиј',
    restore: 'Врати на проверка',
    restoreConfirm: 'Дали да се врати огласот на проверка?',
    restoreSuccess: 'Огласот е вратен на проверка.',
    loading: 'Се вчитува...',
    empty: 'Нема огласи во оваа категорија.',
    refresh: 'Освежи',
    price: 'Цена',
    city: 'Град',
    area: 'Површина',
    bedrooms: 'Спални соби',
    bathrooms: 'Бањи',
    description: 'Опис',
    confirm: 'Дали сте сигурни?',
    error: 'Настана грешка. Обидете се повторно.',
    success: 'Промената е зачувана.',
  },
  sq: {
    title: 'Administrimi i njoftimeve',
    pending: 'Në pritje',
    published: 'Të publikuara',
    rejected: 'Të refuzuara',
    approve: 'Mirato dhe publiko',
    reject: 'Refuzo',
    restore: 'Rikthe për shqyrtim',
    restoreConfirm: 'Ta rikthejmë njoftimin për shqyrtim?',
    restoreSuccess: 'Njoftimi u rikthye për shqyrtim.',
    loading: 'Duke u ngarkuar...',
    empty: 'Nuk ka njoftime në këtë kategori.',
    refresh: 'Rifresko',
    price: 'Çmimi',
    city: 'Qyteti',
    area: 'Sipërfaqja',
    bedrooms: 'Dhoma gjumi',
    bathrooms: 'Banjo',
    description: 'Përshkrimi',
    confirm: 'A jeni të sigurt?',
    error: 'Ndodhi një gabim. Provoni përsëri.',
    success: 'Ndryshimi u ruajt.',
  },
  en: {
    title: 'Listing Administration',
    pending: 'Pending',
    published: 'Published',
    rejected: 'Rejected',
    approve: 'Approve & Publish',
    reject: 'Reject',
    restore: 'Restore to Pending',
    restoreConfirm: 'Restore this listing for review?',
    restoreSuccess: 'Listing restored to pending.',
    loading: 'Loading...',
    empty: 'No listings in this category.',
    refresh: 'Refresh',
    price: 'Price',
    city: 'City',
    area: 'Area',
    bedrooms: 'Bedrooms',
    bathrooms: 'Bathrooms',
    description: 'Description',
    confirm: 'Are you sure?',
    error: 'An error occurred. Please try again.',
    success: 'Changes saved successfully.',
  },
  ar: {
    title: 'إدارة العقارات',
    pending: 'بانتظار المراجعة',
    published: 'العقارات المنشورة',
    rejected: 'العقارات المرفوضة',
    approve: 'موافقة ونشر',
    reject: 'رفض',
    restore: 'إعادة إلى المراجعة',
    restoreConfirm: 'هل تريد إعادة العقار إلى المراجعة؟',
    restoreSuccess: 'تمت إعادة العقار إلى قائمة المراجعة.',
    loading: 'جارٍ التحميل...',
    empty: 'لا توجد عقارات في هذه الفئة.',
    refresh: 'تحديث',
    price: 'السعر',
    city: 'المدينة',
    area: 'المساحة',
    bedrooms: 'غرف النوم',
    bathrooms: 'الحمامات',
    description: 'الوصف',
    confirm: 'هل أنت متأكد؟',
    error: 'حدث خطأ. حاول مرة أخرى.',
    success: 'تم حفظ التغيير بنجاح.',
  },
};

function AdminDashboard({ lang = 'mk' }) {
  const t = LABELS[lang] || LABELS.en;

  const [activeTab, setActiveTab] = useState('pending');
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [busyId, setBusyId] = useState(null);
  const [notice, setNotice] = useState('');
  const [editingListing, setEditingListing] = useState(null);

const [editForm, setEditForm] = useState({
  title: '',
  description: '',
  transaction_type: '',
  property_type: '',
  city: '',
  neighborhood: '',
  price_eur: '',
  price_mkd: '',
  area_sqm: '',
  bedrooms: '',
  bathrooms: '',
});

    const [newEditImages, setNewEditImages] = useState([]);
  const loadListings = useCallback(async () => {
    setLoading(true);
    setError('');

    const result = await fetchAdminListings(activeTab);

    if (result.ok) {
      setListings(result.listings);
    } else {
      setListings([]);
      setError(t.error);
    }

    setLoading(false);
  }, [activeTab, t.error]);

  useEffect(() => {
    loadListings();
  }, [loadListings]);

  const handleStatusChange = async (listingId, status) => {
  const confirmed = window.confirm(
    status === 'pending' ? t.restoreConfirm : t.confirm
  );

  if (!confirmed) return;

  setBusyId(listingId);
  setNotice('');
  setError('');

  const result = await updateListingStatus(listingId, status);

  if (!result.ok) {
    const errorMessage = result.message
      ? `${t.error} (${result.message})`
      : t.error;

    setError(errorMessage);
    setBusyId(null);
    return;
  }

  setNotice(status === 'pending' ? t.restoreSuccess : t.success);
  setBusyId(null);
  await loadListings();
};
  
const handleEditClick = (listing) => {
  setEditingListing(listing);
  setNewEditImages([]);

  setEditForm({
    title: listing.title || '',
    description: listing.description || '',
    transaction_type: listing.transaction_type || '',
    property_type: listing.property_type || '',
    city: listing.city || '',
    neighborhood: listing.neighborhood || '',
    price_eur: listing.price_eur ?? '',
    price_mkd: listing.price_mkd ?? '',
    area_sqm: listing.area_sqm ?? '',
    bedrooms: listing.bedrooms ?? '',
    bathrooms: listing.bathrooms ?? '',

    floorNumber: listing.floor_number ?? '',
    heatingType: listing.heating_type || '',
    furnishingStatus: listing.furnishing_status || '',
    hasParking:
      listing.has_parking === true
        ? 'yes'
        : listing.has_parking === false
          ? 'no'
          : '',
    parkingType: listing.parking_type || '',
    hasStorage:
      listing.has_storage === true
        ? 'yes'
        : listing.has_storage === false
          ? 'no'
          : '',
  });

  setNotice('');
  setError('');
};

  setNotice('');
  setError('');
};

const handleSaveEdit = async (e) => {
  e.preventDefault();

  if (!editingListing) return;

  const numericFields = [
    'price_eur',
    'price_mkd',
    'area_sqm',
    'bedrooms',
    'bathrooms',
  ];

  
const updates = { ...editForm };

updates.floor_number =
  updates.floorNumber !== ''
    ? Number(updates.floorNumber)
    : null;

updates.heating_type = updates.heatingType || null;
updates.furnishing_status = updates.furnishingStatus || null;

updates.has_parking =
  updates.hasParking === 'yes'
    ? true
    : updates.hasParking === 'no'
      ? false
      : null;

updates.parking_type =
  updates.hasParking === 'yes'
    ? updates.parkingType || null
    : null;

updates.has_storage =
  updates.hasStorage === 'yes'
    ? true
    : updates.hasStorage === 'no'
      ? false
      : null;

delete updates.floorNumber;
delete updates.heatingType;
delete updates.furnishingStatus;
delete updates.hasParking;
delete updates.parkingType;
delete updates.hasStorage;


  for (const field of numericFields) {
    if (updates[field] === '') {
      updates[field] = null;
    } else {
      const value = Number(updates[field]);

      if (!Number.isFinite(value)) {
        setError('Please enter valid numeric values.');
        return;
      }

      updates[field] = value;
    }
  }

  setBusyId(editingListing.id);
  setError('');
  setNotice('');

  const result = await updateListing(editingListing.id, updates);

  if (!result.ok) {
    setError(result.message || t.error);
    setBusyId(null);
    return;
  }

  if (newEditImages.length > 0) {
    const imageResult = await uploadListingImages(
      editingListing.id,
      newEditImages
    );

    if (!imageResult.ok) {
      setError(
        lang === 'ar'
          ? 'تم تحديث بيانات العقار، لكن فشل رفع الصور الجديدة.'
          : 'Listing details updated, but uploading new images failed.'
      );
      setBusyId(null);
      await loadListings();
      return;
    }
  }

  setEditingListing(null);
  setNewEditImages([]);

  setNotice(
    lang === 'ar'
      ? 'تم تحديث العقار والصور بنجاح.'
      : lang === 'mk'
      ? 'Огласот и сликите се успешно ажурирани.'
      : lang === 'sq'
      ? 'Njoftimi dhe fotografitë u përditësuan me sukses.'
      : 'Listing and images updated successfully.'
  );

  setBusyId(null);

  await loadListings();
};

  const formatPrice = (listing) => {
    const price = listing.price_eur;
    if (price == null) return '—';

    return new Intl.NumberFormat(
      lang === 'ar' ? 'ar' : lang === 'mk' ? 'mk-MK' : 'en'
    ).format(Number(price)) + ' €';
  };

  return (
    <>
  <AdminOverview lang={lang} />

  <section className="admin-dashboard" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
      <div className="admin-dashboard-header">
        <div>
          <span className="admin-eyebrow">PROPERTA / ADMIN</span>
          <h2>{t.title}</h2>
        </div>

        <button
          type="button"
          className="admin-refresh"
          onClick={loadListings}
          disabled={loading}
        >
          {t.refresh}
        </button>
      </div>

      <div className="admin-tabs">
        {TABS.map((tab) => (
          <button
            type="button"
            key={tab}
            className={activeTab === tab ? 'active' : ''}
            onClick={() => {
              setNotice('');
              setActiveTab(tab);
            }}
          >
            {t[tab]}
          </button>
        ))}
      </div>

      {notice && <div className="admin-notice">{notice}</div>}
      {error && <div className="admin-error">{error}</div>}

      {loading ? (
        <div className="admin-empty">{t.loading}</div>
      ) : listings.length === 0 ? (
        <div className="admin-empty">{t.empty}</div>
      ) : (
        <div className="admin-list">
          {listings.map((listing) => (
            <article className="admin-listing" key={listing.id}>
              <div className="admin-listing-images">
                {listing.listing_images?.length > 0 ? (
                  listing.listing_images.map((image) => (
                    <img
                      key={image.id}
                      src={image.image_url}
                      alt={listing.title}
                    />
                  ))
                ) : (
                  <div className="admin-no-image">No image</div>
                )}
              </div>

              <div className="admin-listing-content">
                <div className="admin-listing-title">
                  <h3>{listing.title}</h3>
                  <span className={`admin-status ${listing.status}`}>
                    {t[listing.status] || listing.status}
                  </span>
                </div>

                <div className="admin-listing-meta">
                  <span>{t.price}: {formatPrice(listing)}</span>
                  <span>{t.city}: {listing.city || '—'}</span>
                  <span>
                    {t.area}: {listing.area_sqm ?? '—'} m²
                  </span>
                  <span>
                    {t.bedrooms}: {listing.bedrooms ?? '—'}
                  </span>
                  <span>
                    {t.bathrooms}: {listing.bathrooms ?? '—'}
                  </span>
                </div>

                {listing.description && (
                  <div className="admin-description">
                    <strong>{t.description}:</strong>
                    <p>{listing.description}</p>
                  </div>
                )}

               
<div className="admin-actions">
  <button
    type="button"
    className="admin-edit"
    disabled={busyId === listing.id}
    onClick={() => handleEditClick(listing)}
  >
    Edit
  </button>
</div>
  {(activeTab === 'pending' || activeTab === 'rejected') && (
  <div className="admin-actions">
    {activeTab === 'pending' && (
      <>
        <button
          type="button"
          className="admin-approve"
          disabled={busyId === listing.id}
          onClick={() =>
            handleStatusChange(listing.id, 'published')
          }
        >
          {busyId === listing.id ? '...' : t.approve}
        </button>

        <button
          type="button"
          className="admin-reject"
          disabled={busyId === listing.id}
          onClick={() =>
            handleStatusChange(listing.id, 'rejected')
          }
        >
          {busyId === listing.id ? '...' : t.reject}
        </button>
      </>
    )}

    {activeTab === 'rejected' && (
      <button
        type="button"
        className="admin-approve"
        disabled={busyId === listing.id}
        onClick={() =>
          handleStatusChange(listing.id, 'pending')
        }
      >
        {busyId === listing.id ? '...' : t.restore}
      </button>
    )}
  </div>
)}
              </div>
            </article>
          ))}
                </div>
      )}

      {editingListing && (
  <div
  className="admin-modal-overlay"
  onClick={() => setEditingListing(null)}
>
    <form
  className="admin-edit-form admin-edit-modal"
  onSubmit={handleSaveEdit}
  onClick={(e) => e.stopPropagation()}
>
  <div className="admin-edit-header">
    <h3>Edit Listing</h3>

    <button
      type="button"
      className="admin-edit-close"
      onClick={() => setEditingListing(null)}
      aria-label="Close"
    >
      ×
    </button>
  </div>

          <label>Title</label>
          <input
            value={editForm.title}
            onChange={(e) =>
              setEditForm({ ...editForm, title: e.target.value })
            }
          />

          <label>Description</label>
          <textarea
            value={editForm.description}
            onChange={(e) =>
              setEditForm({ ...editForm, description: e.target.value })
            }
          />

          <label>Transaction Type</label>
          <input
            value={editForm.transaction_type}
            onChange={(e) =>
              setEditForm({ ...editForm, transaction_type: e.target.value })
            }
          />

          <label>Property Type</label>
          <input
            value={editForm.property_type}
            onChange={(e) =>
              setEditForm({ ...editForm, property_type: e.target.value })
            }
          />

          <label>City</label>
          <input
            value={editForm.city}
            onChange={(e) =>
              setEditForm({ ...editForm, city: e.target.value })
            }
          />

          <label>Neighborhood</label>
          <input
            value={editForm.neighborhood}
            onChange={(e) =>
              setEditForm({ ...editForm, neighborhood: e.target.value })
            }
          />

          <label>Price EUR</label>
          <input
            type="number"
            value={editForm.price_eur}
            onChange={(e) =>
              setEditForm({ ...editForm, price_eur: e.target.value })
            }
          />

          <label>Price MKD</label>
          <input
            type="number"
            value={editForm.price_mkd}
            onChange={(e) =>
              setEditForm({ ...editForm, price_mkd: e.target.value })
            }
          />

          <label>Area (sqm)</label>
          <input
            type="number"
            value={editForm.area_sqm}
            onChange={(e) =>
              setEditForm({ ...editForm, area_sqm: e.target.value })
            }
          />

          <label>Bedrooms</label>
          <input
            type="number"
            value={editForm.bedrooms}
            onChange={(e) =>
              setEditForm({ ...editForm, bedrooms: e.target.value })
            }
          />

          <label>Bathrooms</label>
          <input
            type="number"
            value={editForm.bathrooms}
            onChange={(e) =>
              setEditForm({ ...editForm, bathrooms: e.target.value })
            }
          />

<label>Floor Number</label>
<input
  type="number"
  value={editForm.floorNumber}
  onChange={(e) =>
    setEditForm({ ...editForm, floorNumber: e.target.value })
  }
/>

<label>Heating Type</label>
<div className="heating-edit-options">
  {[
    { value: 'central', label: 'Central' },
    { value: 'electric', label: 'Electric' },
    { value: 'gas', label: 'Gas' },
    { value: 'underfloor', label: 'Underfloor' },
    { value: 'heat_pump', label: 'Heat Pump' },
    { value: 'other', label: 'Other' },
  ].map((option) => {
    const selected = (editForm.heatingType || '')
      .split(',')
      .filter(Boolean)
      .includes(option.value);

    return (
      <button
        key={option.value}
        type="button"
        className={`heating-dropdown-option ${selected ? 'selected' : ''}`}
        onClick={() => {
          const current = (editForm.heatingType || '')
            .split(',')
            .filter(Boolean);

          const updated = selected
            ? current.filter((value) => value !== option.value)
            : [...current, option.value];

          setEditForm({
            ...editForm,
            heatingType: updated.join(','),
          });
        }}
      >
        {option.label}
      </button>
    );
  })}
</div>

<label>Furnishing Status</label>
<select
  value={editForm.furnishingStatus}
  onChange={(e) =>
    setEditForm({ ...editForm, furnishingStatus: e.target.value })
  }
>
  <option value="">Select Option</option>
  <option value="furnished">Furnished</option>
  <option value="semi_furnished">Semi Furnished</option>
  <option value="unfurnished">Unfurnished</option>
</select>

<label>Has Parking</label>
<select
  value={editForm.hasParking}
  onChange={(e) =>
    setEditForm({
      ...editForm,
      hasParking: e.target.value,
      parkingType: e.target.value === 'yes' ? editForm.parkingType : '',
    })
  }
>
  <option value="">Select Option</option>
  <option value="yes">Yes</option>
  <option value="no">No</option>
</select>

{editForm.hasParking === 'yes' && (
  <>
    <label>Parking Type</label>
    <select
      value={editForm.parkingType}
      onChange={(e) =>
        setEditForm({ ...editForm, parkingType: e.target.value })
      }
    >
      <option value="">Select Option</option>
      <option value="indoor">Indoor</option>
      <option value="outdoor">Outdoor</option>
    </select>
  </>
)}

<label>Has Storage</label>
<select
  value={editForm.hasStorage}
  onChange={(e) =>
    setEditForm({ ...editForm, hasStorage: e.target.value })
  }
>
  <option value="">Select Option</option>
  <option value="yes">Yes</option>
  <option value="no">No</option>
</select>

        
          <label>Current Property Images</label>

          
          
<div className="admin-current-images">
  {(editingListing.listing_images || []).map((image, index) => (
    <div key={image.id} className="admin-image-item">
      <img
        src={image.image_url}
        alt="Property"
        className="admin-edit-image-preview"
      />

      <button
        type="button"
        className="admin-set-main-image"
        disabled={busyId === editingListing.id || index === 0}
        onClick={async () => {
          setBusyId(editingListing.id);

          const result = await setMainListingImage(
            editingListing.id,
            image.id
          );

          if (result.ok) {
            await loadListings();

            setEditingListing((current) => ({
              ...current,
              listing_images: [
                image,
                ...current.listing_images.filter(
                  (item) => item.id !== image.id
                ),
              ].map((item, position) => ({
                ...item,
                sort_order: position,
              })),
            }));

            setNotice(
              lang === 'ar'
                ? 'تم تعيين الصورة الرئيسية بنجاح.'
                : 'Main image updated successfully.'
            );
          } else {
            setError(result.message || t.error);
          }

          setBusyId(null);
        }}
      >
        {index === 0 ? 'Main Image' : 'Set as Main'}
      </button>

      <button
        type="button"
        className="admin-delete-image"
        disabled={busyId === editingListing.id}
        onClick={async () => {
          const confirmed = window.confirm(
            lang === 'ar'
              ? 'هل أنت متأكد من حذف هذه الصورة؟'
              : 'Are you sure you want to delete this image?'
          );

          if (!confirmed) return;

          setBusyId(editingListing.id);

          const result = await deleteListingImage(
            editingListing.id,
            image.id
          );

          if (result.ok) {
            setEditingListing((current) => ({
              ...current,
              listing_images: current.listing_images
                .filter((item) => item.id !== image.id)
                .map((item, position) => ({
                  ...item,
                  sort_order: position,
                })),
            }));

            await loadListings();

            setNotice(
              lang === 'ar'
                ? 'تم حذف الصورة بنجاح.'
                : 'Image deleted successfully.'
            );
          } else {
            setError(result.message || t.error);
          }

          setBusyId(null);
        }}
      >
        Delete Image
      </button>
    </div>
  ))}
</div>



          <label>Add New Images</label>
          <input
            type="file"
            accept="image/*"
            multiple
            onChange={(e) =>
              setNewEditImages(Array.from(e.target.files || []))
            }
          />

          {newEditImages.length > 0 && (
            <p>
              {newEditImages.length} new image(s) selected
            </p>
          )}

            <button type="submit" disabled={busyId === editingListing.id}>
            {busyId === editingListing.id ? 'Saving...' : 'Save Changes'}
          </button>

          <button
            type="button"
            onClick={() => setEditingListing(null)}
          >
            Cancel
          </button>
                </form>
  </div>
)}
    </section>
    </>
  );
}

export default AdminDashboard;
