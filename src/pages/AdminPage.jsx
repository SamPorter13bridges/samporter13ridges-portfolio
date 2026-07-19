import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';

import './AdminPage.css';

const COUNTRY_ARCHIVE_KEYS = {
  Australia: 'australia',
  China: 'china',
  Italy: 'italy',
  Japan: 'japan',
  Korea: 'korea',
  Vatican: 'vatican'
};

const EMPTY_SPECS = {
  camera: '',
  lens: '',
  focalLength: '',
  shutter: '',
  aperture: '',
  iso: '',
  fileId: '',
  keywords: ''
};

function emptyPhoto(location) {
  return {
    id: '',
    img: '',
    width: 0,
    height: 0,
    title: '',
    meta: '',
    location: location?.name ?? '',
    story: '',
    specs: { ...EMPTY_SPECS },
    locationId: location?.id ?? '',
    countryKey: COUNTRY_ARCHIVE_KEYS[location?.country] ?? ''
  };
}

async function request(url, options) {
  const response = await fetch(url, {
    ...options,
    headers: options?.body ? { 'Content-Type': 'application/json' } : undefined
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.error || '操作失败');
  return data;
}

function readImage(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('无法读取图片'));
    reader.onload = () => {
      const image = new Image();
      image.onerror = () => reject(new Error('无法识别图片尺寸'));
      image.onload = () => {
        resolve({
          base64: String(reader.result).split(',')[1],
          width: image.naturalWidth,
          height: image.naturalHeight
        });
      };
      image.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

function TextField({ label, value, onChange, required = true, type = 'text', placeholder = '', readOnly = false }) {
  return (
    <label className="admin-field">
      <span>{label}{required ? <em>*</em> : null}</span>
      <input
        type={type}
        value={value}
        placeholder={placeholder}
        required={required}
        readOnly={readOnly}
        onChange={(event) => onChange(event.target.value)}
      />
    </label>
  );
}

export default function AdminPage() {
  const [bootstrap, setBootstrap] = useState({ photos: [], locations: [], archives: [] });
  const [selectedId, setSelectedId] = useState(null);
  const [lastEditedId, setLastEditedId] = useState(null);
  const [form, setForm] = useState(null);
  const [mode, setMode] = useState('edit');
  const [search, setSearch] = useState('');
  const [file, setFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState('');
  const [status, setStatus] = useState({ type: 'loading', message: '正在读取照片数据…' });
  const [saving, setSaving] = useState(false);

  const loadBootstrap = async (preferredId) => {
    try {
      const data = await request('/api/admin/bootstrap');
      setBootstrap(data);
      const nextId = preferredId ?? selectedId ?? data.photos[0]?.id ?? null;
      const photo = data.photos.find((item) => item.id === nextId) ?? data.photos[0] ?? null;
      setSelectedId(photo?.id ?? null);
      setLastEditedId(photo?.id ?? null);
      setForm(photo ? structuredClone(photo) : emptyPhoto(data.locations[0]));
      setMode(photo ? 'edit' : 'create');
      setStatus({ type: 'ready', message: `${data.photos.length} 张照片` });
    } catch (error) {
      setStatus({ type: 'error', message: error.message });
    }
  };

  useEffect(() => {
    loadBootstrap();
    // Initial data is loaded once; later changes are applied from API responses.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!file) {
      setPreviewUrl('');
      return undefined;
    }
    const url = URL.createObjectURL(file);
    setPreviewUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);

  const filteredPhotos = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return bootstrap.photos;
    return bootstrap.photos.filter((photo) =>
      [photo.id, photo.title, photo.location, photo.meta, photo.specs?.fileId]
        .join(' ')
        .toLowerCase()
        .includes(query)
    );
  }, [bootstrap.photos, search]);

  const selectPhoto = (photo) => {
    setMode('edit');
    setSelectedId(photo.id);
    setLastEditedId(photo.id);
    setForm(structuredClone(photo));
    setFile(null);
    setStatus({ type: 'ready', message: `正在编辑 ID ${photo.id}` });
  };

  const startCreate = () => {
    setMode('create');
    setSelectedId(null);
    setForm(emptyPhoto(bootstrap.locations[0]));
    setFile(null);
    setStatus({ type: 'ready', message: '正在添加新照片' });
  };

  const cancelCreate = () => {
    const previousPhoto =
      bootstrap.photos.find((photo) => photo.id === lastEditedId) ?? bootstrap.photos[0] ?? null;
    if (!previousPhoto) return;

    setMode('edit');
    setSelectedId(previousPhoto.id);
    setLastEditedId(previousPhoto.id);
    setForm(structuredClone(previousPhoto));
    setFile(null);
    setStatus({ type: 'ready', message: `正在编辑 ID ${previousPhoto.id}` });
  };

  const updateForm = (field, value) => setForm((current) => ({ ...current, [field]: value }));
  const updateSpec = (field, value) =>
    setForm((current) => ({ ...current, specs: { ...current.specs, [field]: value } }));

  const changeLocation = (locationId) => {
    const location = bootstrap.locations.find((item) => item.id === locationId);
    if (!location) return;
    setForm((current) => ({
      ...current,
      locationId,
      location: location.name,
      countryKey: COUNTRY_ARCHIVE_KEYS[location.country] ?? current.countryKey
    }));
  };

  const submit = async (event) => {
    event.preventDefault();
    if (!form || saving) return;
    setSaving(true);
    setStatus({ type: 'loading', message: mode === 'create' ? '正在添加照片…' : '正在保存修改…' });

    try {
      let savedPhoto;
      if (mode === 'create') {
        if (!file) throw new Error('请先选择图片');
        const image = await readImage(file);
        savedPhoto = await request('/api/admin/photos', {
          method: 'POST',
          body: JSON.stringify({
            photo: { ...form, width: image.width, height: image.height },
            upload: { name: file.name, base64: image.base64 }
          })
        });
      } else {
        savedPhoto = await request(`/api/admin/photos/${encodeURIComponent(form.id)}`, {
          method: 'PUT',
          body: JSON.stringify(form)
        });
      }

      setBootstrap((current) => ({
        ...current,
        photos: mode === 'create'
          ? [...current.photos, savedPhoto]
          : current.photos.map((photo) => photo.id === savedPhoto.id ? savedPhoto : photo)
      }));
      setMode('edit');
      setSelectedId(savedPhoto.id);
      setLastEditedId(savedPhoto.id);
      setForm(structuredClone(savedPhoto));
      setFile(null);
      setStatus({ type: 'success', message: `照片 ID ${savedPhoto.id} 已保存` });
    } catch (error) {
      setStatus({ type: 'error', message: error.message });
    } finally {
      setSaving(false);
    }
  };

  const removePhoto = async () => {
    if (!form?.id || saving) return;
    const confirmed = window.confirm(`确定删除「${form.title}」吗？原图会移动到 .photo-trash。`);
    if (!confirmed) return;

    setSaving(true);
    setStatus({ type: 'loading', message: '正在删除照片…' });
    try {
      await request(`/api/admin/photos/${encodeURIComponent(form.id)}`, { method: 'DELETE' });
      const remaining = bootstrap.photos.filter((photo) => photo.id !== form.id);
      setBootstrap((current) => ({ ...current, photos: remaining }));
      const nextPhoto = remaining[0] ?? null;
      setSelectedId(nextPhoto?.id ?? null);
      setLastEditedId(nextPhoto?.id ?? null);
      setForm(nextPhoto ? structuredClone(nextPhoto) : emptyPhoto(bootstrap.locations[0]));
      setMode(nextPhoto ? 'edit' : 'create');
      setStatus({ type: 'success', message: '照片已移至回收目录' });
    } catch (error) {
      setStatus({ type: 'error', message: error.message });
    } finally {
      setSaving(false);
    }
  };

  if (!form) {
    return <div className="admin-loading">{status.message}</div>;
  }

  return (
    <main className="admin-page">
      <header className="admin-header">
        <div>
          <span>LOCAL PHOTO DESK</span>
          <h1>作品管理员</h1>
        </div>
        <div className="admin-header-actions">
          <p className={`admin-status is-${status.type}`}>{status.message}</p>
          <Link to="/">返回网站</Link>
        </div>
      </header>

      <div className="admin-workspace">
        <aside className="admin-library">
          <div className="admin-library-tools">
            <div className="admin-mode-tabs" role="tablist" aria-label="管理员模式">
              <button
                type="button"
                role="tab"
                aria-selected={mode === 'edit'}
                className={mode === 'edit' ? 'is-active' : ''}
                onClick={() => mode === 'create' && cancelCreate()}
              >
                编辑照片
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={mode === 'create'}
                className={mode === 'create' ? 'is-active' : ''}
                onClick={startCreate}
              >
                ＋ 添加照片
              </button>
            </div>
            {mode === 'create' ? <p className="admin-mode-hint">点击“编辑照片”或下方任意照片即可返回编辑。</p> : null}
            <input
              type="search"
              value={search}
              placeholder="搜索标题、地点或文件编号"
              aria-label="搜索照片"
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>
          <div className="admin-photo-list">
            {filteredPhotos.map((photo) => (
              <button
                key={photo.id}
                type="button"
                className={selectedId === photo.id && mode === 'edit' ? 'is-active' : ''}
                onClick={() => selectPhoto(photo)}
              >
                <img src={photo.img} alt="" loading="lazy" />
                <span><strong>{photo.title}</strong><small>#{photo.id} · {photo.location}</small></span>
              </button>
            ))}
          </div>
        </aside>

        <form className="admin-editor" onSubmit={submit}>
          <section className="admin-preview-panel">
            <div className="admin-preview">
              {(previewUrl || form.img) ? <img src={previewUrl || form.img} alt={form.title || '照片预览'} /> : <span>选择一张照片</span>}
            </div>
            <div className="admin-preview-meta">
              <span>{mode === 'create' ? 'NEW ENTRY' : `PHOTO #${form.id}`}</span>
              <strong>{form.width && form.height ? `${form.width} × ${form.height}` : '等待读取尺寸'}</strong>
            </div>
            {mode === 'create' ? (
              <label className="admin-upload">
                <span>选择图片</span>
                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp,image/avif"
                  required
                  onChange={(event) => setFile(event.target.files?.[0] ?? null)}
                />
                <small>{file?.name ?? 'JPG、PNG、WebP 或 AVIF'}</small>
              </label>
            ) : null}
          </section>

          <section className="admin-form-section">
            <div className="admin-section-title"><span>01</span><h2>作品信息</h2></div>
            <div className="admin-form-grid">
              <TextField label="照片标题" value={form.title} onChange={(value) => updateForm('title', value)} />
              <TextField label="英文副标题" value={form.meta} onChange={(value) => updateForm('meta', value)} />
              <label className="admin-field">
                <span>拍摄地点<em>*</em></span>
                <select value={form.locationId} required onChange={(event) => changeLocation(event.target.value)}>
                  {bootstrap.locations.map((location) => <option key={location.id} value={location.id}>{location.name}</option>)}
                </select>
              </label>
              <TextField
                label="国家档案（自动）"
                value={form.countryKey}
                readOnly
                onChange={(value) => updateForm('countryKey', value)}
              />
              <label className="admin-field is-wide">
                <span>照片故事<em>*</em></span>
                <textarea value={form.story} required rows="5" onChange={(event) => updateForm('story', event.target.value)} />
              </label>
            </div>
          </section>

          <section className="admin-form-section">
            <div className="admin-section-title"><span>02</span><h2>拍摄参数</h2></div>
            <div className="admin-form-grid is-specs">
              <TextField label="相机" value={form.specs.camera} onChange={(value) => updateSpec('camera', value)} />
              <TextField label="镜头" value={form.specs.lens} onChange={(value) => updateSpec('lens', value)} />
              <TextField label="焦段" value={form.specs.focalLength} onChange={(value) => updateSpec('focalLength', value)} />
              <TextField label="快门" value={form.specs.shutter} onChange={(value) => updateSpec('shutter', value)} />
              <TextField label="光圈" value={form.specs.aperture} onChange={(value) => updateSpec('aperture', value)} />
              <TextField label="ISO" value={form.specs.iso} onChange={(value) => updateSpec('iso', value)} />
              <TextField label="文件编号" value={form.specs.fileId} onChange={(value) => updateSpec('fileId', value)} />
              <TextField label="关键词" value={form.specs.keywords} onChange={(value) => updateSpec('keywords', value)} />
            </div>
          </section>

          <footer className="admin-editor-actions">
            <button type="submit" className="admin-save" disabled={saving}>{saving ? '处理中…' : mode === 'create' ? '添加到作品集' : '保存修改'}</button>
            {mode === 'edit' ? <button type="button" className="admin-delete" disabled={saving} onClick={removePhoto}>删除这张照片</button> : null}
          </footer>
        </form>
      </div>
    </main>
  );
}
