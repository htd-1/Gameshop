import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { gamesApi, genresApi } from '../services/api';
import type { Genre } from '../types';
import './GameForm.css';

interface FormState {
  name: string;
  genreId: number;
  price: string;
  releaseDate: string;
}

type FormErrors = {
  [K in keyof FormState]?: string;
};

export default function GameForm() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const isEdit = Boolean(id);

  const [genres, setGenres] = useState<Genre[]>([]);
  const [form, setForm] = useState<FormState>({
    name: '',
    genreId: 0,
    price: '',
    releaseDate: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [loading, setLoading] = useState(isEdit);

  useEffect(() => {
    genresApi.getAll().then(setGenres);
  }, []);

  useEffect(() => {
    if (!id) return;
    gamesApi.getById(Number(id)).then((game) => {
      setForm({
        name: game.name,
        genreId: game.genre,
        price: game.price.toString(),
        releaseDate: game.releaseDate,
      });
      setLoading(false);
    });
  }, [id]);

  const validate = (): boolean => {
    const newErrors: FormErrors = {};
    if (!form.name.trim()) newErrors.name = '请输入游戏名称';
    else if (form.name.length > 50) newErrors.name = '名称不能超过50个字符';
    if (!form.genreId) newErrors.genreId = '请选择游戏类型';
    const price = parseFloat(form.price);
    if (!form.price || isNaN(price) || price < 1 || price > 100)
      newErrors.price = '价格需在 $1 - $100 之间';
    if (!form.releaseDate) newErrors.releaseDate = '请选择发行日期';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate() || submitting) return;

    setSubmitting(true);
    try {
      const payload = {
        name: form.name.trim(),
        genreId: form.genreId,
        price: parseFloat(form.price),
        releaseDate: form.releaseDate,
      };

      if (isEdit) {
        await gamesApi.update(Number(id), payload);
      } else {
        await gamesApi.create(payload);
      }
      navigate('/');
    } catch {
      setSubmitting(false);
    }
  };

  const updateField = (field: keyof FormState, value: string | number) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  if (loading) {
    return (
      <div className="form-loading">
        <div className="form-skeleton" />
      </div>
    );
  }

  return (
    <div className="form-page">
      <div className="form-header">
        <button className="btn-back-link" onClick={() => navigate(-1)}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="m15 18-6-6 6-6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          返回
        </button>
        <h1 className="form-title">{isEdit ? '编辑游戏' : '添加新游戏'}</h1>
        <p className="form-subtitle">
          {isEdit ? '修改游戏信息并保存' : '填写以下信息添加一款新游戏到游戏库'}
        </p>
      </div>

      <form className="game-form" onSubmit={handleSubmit}>
        <div className="form-grid">
          <div className="form-group">
            <label className="form-label">
              游戏名称 <span className="required">*</span>
            </label>
            <input
              type="text"
              placeholder="例如: Cyberpunk 2077"
              value={form.name}
              onChange={(e) => updateField('name', e.target.value)}
              className={errors.name ? 'has-error' : ''}
              maxLength={50}
            />
            {errors.name && <span className="field-error">{errors.name}</span>}
          </div>

          <div className="form-group">
            <label className="form-label">
              游戏类型 <span className="required">*</span>
            </label>
            <select
              value={form.genreId}
              onChange={(e) => updateField('genreId', Number(e.target.value))}
              className={errors.genreId ? 'has-error' : ''}
            >
              <option value={0}>选择类型...</option>
              {genres.map((genre) => (
                <option key={genre.id} value={genre.id}>
                  {genre.name}
                </option>
              ))}
            </select>
            {errors.genreId && <span className="field-error">{errors.genreId}</span>}
          </div>

          <div className="form-group">
            <label className="form-label">
              价格 (USD) <span className="required">*</span>
            </label>
            <div className="input-prefix-wrapper">
              <span className="input-prefix">$</span>
              <input
                type="number"
                placeholder="59.99"
                value={form.price}
                onChange={(e) => updateField('price', e.target.value)}
                className={errors.price ? 'has-error' : ''}
                min="1"
                max="100"
                step="0.01"
              />
            </div>
            {errors.price && <span className="field-error">{errors.price}</span>}
          </div>

          <div className="form-group">
            <label className="form-label">
              发行日期 <span className="required">*</span>
            </label>
            <input
              type="date"
              value={form.releaseDate}
              onChange={(e) => updateField('releaseDate', e.target.value)}
              className={errors.releaseDate ? 'has-error' : ''}
            />
            {errors.releaseDate && <span className="field-error">{errors.releaseDate}</span>}
          </div>
        </div>

        <div className="form-actions">
          <button
            type="button"
            className="btn-cancel"
            onClick={() => navigate(-1)}
          >
            取消
          </button>
          <button
            type="submit"
            className="btn-submit"
            disabled={submitting}
          >
            {submitting ? (
              <span className="submit-loading">保存中...</span>
            ) : (
              <>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M20 6L9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                {isEdit ? '保存更改' : '添加游戏'}
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
