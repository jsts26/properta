import { useRef, useState } from 'react';
import Modal from './Modal';
import { Upload, X, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import { createListing, uploadListingImages } from '../lib/createListing';
import { sessionUser } from '../lib/auth';

const TYPE_KEYS = ['apartment', 'house', 'office', 'shop', 'land'];
const CITY_KEYS = ['skopje', 'ohrid', 'tetovo', 'gostivar'];
const SKOPJE_AREA_KEYS = [
  'all',
  'skopjeCenter',
  'karpos',
  'kiselaVoda',
  'aerodrom',
  'gaziBaba',
  'butel',
  'chair',
  'gjorchePetrov',
  'saraj',
  'shutoOrizari',
  'sopishte',
  'studenichani',
  'zelenikovo',
  'petrovec',
  'ilinden',
  'aracinovo',
  'chucherSandevo',
  'autokomanda',
];

export default function ListPropertyModal({ t, lang, onClose }) {
  const u = t.submit;
 const [form, setForm] = useState({
  title: '',
  mode: 'rent',
  city: 'skopje',
  neighborhood: 'all',
  type: 'apartment',
  price: '',
  area: '',
  bedrooms: '',
  bathrooms: '',
  floorNumber: '',
  heatingType: '',
  furnishingStatus: '',
  hasParking: '',
  parkingType: '',
  hasStorage: '',
  description: '',
  phone: '',
});
  const [images, setImages] = useState([]);
  const [imageError, setImageError] = useState('');
  const [photoUploadResult, setPhotoUploadResult] = useState(null);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | saving | saved | error
  const [errCode, setErrCode] = useState('');
  const [needAuth, setNeedAuth] = useState(false);
  const fileRef = useRef(null);

  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  

  
const addImages = (e) => {
  const selectedFiles = Array.from(e.target.files || []);
  e.target.value = '';

  setImageError('');

  const MAX_IMAGES = 10;
  const MAX_FILE_SIZE = 5 * 1024 * 1024;
  const allowedTypes = ['image/jpeg', 'image/png', 'image/webp'];

  const remaining = MAX_IMAGES - images.length;

  if (remaining <= 0) {
    setImageError('Maximum 10 images allowed.');
    return;
  }

  const files = selectedFiles.slice(0, remaining);
  const errors = [];

  if (selectedFiles.length > remaining) {
    errors.push('Maximum 10 images allowed.');
  }

  files.forEach((file) => {
    if (!allowedTypes.includes(file.type)) {
      errors.push(`${file.name}: Only JPG, PNG and WebP images are allowed.`);
      return;
    }

    if (file.size > MAX_FILE_SIZE) {
      errors.push(`${file.name}: Image must be 5 MB or less.`);
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      setImages((prev) => {
        const duplicate = prev.some(
          (img) =>
            img.name === file.name &&
            img.file.size === file.size &&
            img.file.lastModified === file.lastModified
        );

        if (duplicate || prev.length >= MAX_IMAGES) {
          return prev;
        }

        return [
          ...prev,
          {
            file,
            name: file.name,
            url: reader.result,
          },
        ];
      });
    };

    reader.onerror = () => {
      setImageError(`Failed to read image: ${file.name}`);
    };

    reader.readAsDataURL(file);
  });

  if (errors.length > 0) {
    setImageError(errors.join(' '));
  }
};

  const removeImage = (i) => setImages(images.filter((_, idx) => idx !== i));

  const validate = () => {
    const errs = {};
    if (!form.title.trim() || form.title.trim().length < 5) errs.title = u.errTitle;
    if (!form.price || Number(form.price) <= 0) errs.price = u.errPrice;
    if (!form.area || Number(form.area) <= 0) errs.area = u.errArea;
    if (!form.description.trim()) errs.description = u.errDesc;
    if (!/^[+0-9 ()-]{6,}$/.test(form.phone.trim())) errs.phone = u.errPhone;
    return errs;
  };

  
const submit = async (e) => {
  e.preventDefault();
  setErrors({});
  setErrCode('');
  setNeedAuth(false);
  setPhotoUploadResult(null);

  const errs = validate();

  if (Object.keys(errs).length) {
    setErrors(errs);
    return;
  }

  const { user, profile } = await sessionUser();

  if (!user) {
    setNeedAuth(true);
    setStatus('idle');
    return;
  }

  setStatus('saving');

  const res = await createListing({
    user,
    profile,
    form,
  });

  if (!res.ok) {
    setStatus('error');
    setErrCode(res.code);
    return;
  }

  if (images.length > 0) {
    try {
      const uploadResult = await uploadListingImages(
        res.listingId,
        images
      );

      setPhotoUploadResult(uploadResult);
    } catch {
      setPhotoUploadResult({
        ok: false,
        uploaded: 0,
        failed: images.length,
      });
    }
  }

  setStatus('saved');
};

  return (
    <Modal title={u.title} onClose={onClose} wide>
      {status === 'saved' ? (
  <div className="submit-done">
    <CheckCircle2 size={44} strokeWidth={1.8} />
    <h3>{u.sentTitle}</h3>
    <p>{u.sentBody}</p>

    {images.length > 0 && photoUploadResult && (
      <p className={photoUploadResult.ok ? 'form-notice' : 'form-error'}>
        {photoUploadResult.ok
          ? u.photoSuccess
          : u.photoPartial}
      </p>
    )}

    <button type="button" className="btn btn-gold" onClick={onClose}>
      {u.close}
    </button>
  </div>
      ) : (
        <form className="form" onSubmit={submit} noValidate>
          {needAuth && (
            <p className="form-notice">
              <AlertCircle size={16} strokeWidth={2.2} />
              {u.authRequired}
            </p>
          )}
          {status === 'error' && (
            <p className="form-error" role="alert">
              {errCode === 'config' ? u.errConfig : errCode === 'denied' ? u.errDenied : u.errGeneric}
            </p>
          )}

          <label className="field">
            <span className="field-label">{u.titleField}</span>
            <input type="text" value={form.title} onChange={set('title')} />
            {errors.title && <span className="field-error">{errors.title}</span>}
          </label>

          <div className="form-row">
            <label className="field">
              <span className="field-label">{u.mode}</span>
              <div className="select-wrap">
                <select value={form.mode} onChange={set('mode')}>
                  <option value="rent">{t.search.rent}</option>
                  <option value="sale">{t.search.buy}</option>
                </select>
                <Chevron />
              </div>
            </label>

            <label className="field">
              <span className="field-label">{t.search.city}</span>
              <div className="select-wrap">
                <select value={form.city} onChange={set('city')}>
                  {CITY_KEYS.map((c) => (
                    <option key={c} value={c}>{t.cities[c]}</option>
                  ))}
                </select>
                <Chevron />
              </div>
            
            </label>

            {form.city === 'skopje' && (
              <label className="field">
                <span className="field-label">{t.search.area}</span>
                <div className="select-wrap">
                  <select
                    value={form.neighborhood}
                    onChange={set('neighborhood')}
                  >
                    {SKOPJE_AREA_KEYS.map((a) => (
                      <option key={a} value={a}>
                        {t.areas[a]}
                      </option>
                    ))}
                  </select>
                  <Chevron />
                </div>
              </label>
            )}

            <label className="field">
              <span className="field-label">{t.search.type}</span>

              <div className="select-wrap">
                <select value={form.type} onChange={set('type')}>
                  {TYPE_KEYS.map((tp) => (
                    <option key={tp} value={tp}>{t.types[tp]}</option>
                  ))}
                </select>
                <Chevron />
              </div>
            </label>
          </div>

          <div className="form-row">
            <label className="field">
              <span className="field-label">{u.price}</span>
              <input type="number" min="0" value={form.price} onChange={set('price')} />
              {errors.price && <span className="field-error">{errors.price}</span>}
            </label>
            <label className="field">
              <span className="field-label">{u.area}</span>
              <input type="number" min="0" value={form.area} onChange={set('area')} />
              {errors.area && <span className="field-error">{errors.area}</span>}
            </label>
            <label className="field">
              <span className="field-label">{u.bedrooms}</span>
              <input type="number" min="0" value={form.bedrooms} onChange={set('bedrooms')} />
            </label>
          </div>

          
<div className="form-row">
  <label className="field">
    <span className="field-label">{u.bathrooms}</span>
    <input
      type="number"
      min="0"
      value={form.bathrooms}
      onChange={set('bathrooms')}
    />
  </label>

  <label className="field">
    <span className="field-label">{u.floorNumber}</span>
    <select value={form.floorNumber} onChange={set('floorNumber')}>
      <option value="">{u.selectFloor}</option>
      {Array.from({ length: 31 }, (_, i) => (
        <option key={i} value={i}>{i === 0 ? 'الأرضي' : i}</option>
      ))}
    </select>
  </label>



<div className="field heating-multiselect">
  <span className="field-label">{u.heatingType}</span>

  <details
  className="heating-dropdown"
  ref={(element) => {
    if (element) {
      element.closeDropdown = () => {
        element.open = false;
      };
    }
  }}
>
    <summary className="heating-dropdown-summary">
      {(form.heatingType || '')
        .split(',')
        .filter(Boolean)
        .map((value) => {
          const options = [
            { value: 'central', label: u.central },
            { value: 'electric', label: u.electric },
            { value: 'gas', label: u.gas },
            { value: 'underfloor', label: u.underfloor },
            { value: 'heat_pump', label: u.heatPump },
            { value: 'other', label: u.other },
          ];

          return options.find((option) => option.value === value)?.label;
        })
        .filter(Boolean)
        .join(', ') || u.selectHeating}
    </summary>

    <div className="heating-dropdown-options">
      {[
        { value: 'central', label: u.central },
        { value: 'electric', label: u.electric },
        { value: 'gas', label: u.gas },
        { value: 'underfloor', label: u.underfloor },
        { value: 'heat_pump', label: u.heatPump },
        { value: 'other', label: u.other },
      ].map((option) => {
        const selected = (form.heatingType || '')
          .split(',')
          .filter(Boolean)
          .includes(option.value);

        return (
          <button
            key={option.value}
            type="button"
            className={`heating-dropdown-option ${selected ? 'selected' : ''}`}
            onClick={(e) => {
  const current = (form.heatingType || '')
    .split(',')
    .filter(Boolean);

  const updated = selected
    ? current.filter((value) => value !== option.value)
    : [...current, option.value];

  set('heatingType')({
    target: { value: updated.join(',') },
  });

  e.currentTarget
    .closest('.heating-dropdown')
    .removeAttribute('open');
}}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  </details>
</div>


</div>

<div className="form-row">
  <label className="field">
    <span className="field-label">{u.furnishingStatus}</span>
    <select value={form.furnishingStatus} onChange={set('furnishingStatus')}>
      <option value="">{u.selectFurnishing}</option>
      <option value="furnished">{u.furnished}</option>
      <option value="semi_furnished">{u.semiFurnished}</option>
      <option value="unfurnished">{u.unfurnished}</option>
    </select>
  </label>

  <label className="field">
    <span className="field-label">{u.hasParking}</span>
    <select value={form.hasParking} onChange={set('hasParking')}>
      <option value="">{u.selectOption}</option>
      <option value="yes">{u.yes}</option>
      <option value="no">{u.no}</option>
    </select>
  </label>

  {form.hasParking === 'yes' && (
    <label className="field">
      <span className="field-label">{u.parkingType}</span>
      <select value={form.parkingType} onChange={set('parkingType')}>
        <option value="">{u.selectOption}</option>
        <option value="indoor">{u.indoor}</option>
        <option value="outdoor">{u.outdoor}</option>
      </select>
    </label>
  )}
</div>

<div className="form-row">
  <label className="field">
    <span className="field-label">{u.hasStorage}</span>
    <select value={form.hasStorage} onChange={set('hasStorage')}>
      <option value="">{u.selectOption}</option>
      <option value="yes">{u.yes}</option>
      <option value="no">{u.no}</option>
    </select>
  </label>
</div>

<label className="field">
  <span className="field-label">{u.description}</span>
  <textarea rows={4} value={form.description} onChange={set('description')} />
  {errors.description && <span className="field-error">{errors.description}</span>}
</label>


          <label className="field">
            <span className="field-label">{u.phone}</span>
            <input type="tel" dir="ltr" value={form.phone} onChange={set('phone')} placeholder="+389 ..." />
            {errors.phone && <span className="field-error">{errors.phone}</span>}
          </label>

          
<div className="field">
  <span className="field-label">{u.photos}</span>

  <button type="button" className="upload-btn" onClick={() => fileRef.current?.click()}>
    <Upload size={18} strokeWidth={2.2} />
    {u.addPhotos}
  </button>

  <input
    ref={fileRef}
    type="file"
    accept="image/jpeg,image/png,image/webp"
    multiple
    hidden
    onChange={addImages}
  />

  {imageError && (
    <span className="field-error">{imageError}</span>
  )}

  {images.length > 0 && (
    <div className="thumbs">
                {images.map((img, i) => (
                  <div key={i} className="thumb">
                    <img src={img.url} alt={img.name} />
                    <button type="button" onClick={() => removeImage(i)} aria-label="Remove">
                      <X size={14} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
          <button type="submit" className="btn btn-gold form-submit" disabled={status === 'saving'}>
            {status === 'saving' && <Loader2 size={16} className="spin" />}
            {status === 'saving' ? u.sending : u.submitBtn}
          </button>
        </form>
      )}
    </Modal>
  );
}

function Chevron() {
  return (
    <svg className="select-chevron" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}
