import { useState } from 'react';

export default function EntityForm({ fields, initial, onSubmit, onCancel, submitLabel = 'Enregistrer' }) {
  const empty = Object.fromEntries(fields.map((f) => [f.name, '']));
  const [values, setValues] = useState({ ...empty, ...initial });

  const handleChange = (e) => setValues({ ...values, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    const out = {};
    fields.forEach((f) => {
      const v = values[f.name];
      out[f.name] = f.type === 'number' ? Number(v) : String(v).trim();
    });
    onSubmit(out);
    if (!initial) setValues(empty); // on vide le formulaire après un ajout
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      {fields.map((f) => (
        <label key={f.name}>
          {f.label}
          {f.type === 'textarea' ? (
            <textarea name={f.name} value={values[f.name]} onChange={handleChange} required rows={3} />
          ) : (
            <input
              name={f.name}
              type={f.type || 'text'}
              value={values[f.name]}
              onChange={handleChange}
              min={f.min}
              step={f.step}
              required
            />
          )}
        </label>
      ))}
      <div className="row">
        <button type="submit" className="btn primary">{submitLabel}</button>
        {onCancel && (
          <button type="button" className="btn" onClick={onCancel}>Annuler</button>
        )}
      </div>
    </form>
  );
}
