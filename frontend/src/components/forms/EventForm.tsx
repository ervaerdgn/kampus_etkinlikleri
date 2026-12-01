import React, { useState } from "react";
import type { EventFormData } from "../../context/EventsContext";
import { validateEvent, type EventFormErrors } from "../../utils/validate-event";

interface Props {
  initialValues?: EventFormData;
  onSubmit: (data: EventFormData) => void;
  submitText: string;
}

const defaultValues: EventFormData = {
  title: "",
  category: "",
  date: "",
  time: "",
  location: "",
  description: "",
  capacity: "",
};

const categories = ["Seminer", "Atölye", "Söyleşi", "Yarışma"];

function EventForm({ initialValues = defaultValues, onSubmit, submitText }: Props) {
  const [formData, setFormData] = useState<EventFormData>(initialValues);
  const [errors, setErrors] = useState<EventFormErrors>({});

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const found = validateEvent(formData);
    setErrors(found);

    if (Object.keys(found).length === 0) {
      onSubmit(formData);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="kart" noValidate>
      <div className="alan">
        <label htmlFor="title">Etkinlik Başlığı</label>
        <input
          id="title"
          type="text"
          name="title"
          value={formData.title}
          onChange={handleChange}
          aria-invalid={errors.title ? true : undefined}
        />
        {errors.title && <span className="hata-metni">{errors.title}</span>}
      </div>

      <div className="alan">
        <label htmlFor="category">Kategori</label>
        <select
          id="category"
          name="category"
          value={formData.category}
          onChange={handleChange}
          aria-invalid={errors.category ? true : undefined}
        >
          <option value="">Seçiniz...</option>
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
        {errors.category && <span className="hata-metni">{errors.category}</span>}
      </div>

      <div className="alan">
        <label htmlFor="date">Tarih</label>
        <input
          id="date"
          type="date"
          name="date"
          value={formData.date}
          onChange={handleChange}
          aria-invalid={errors.date ? true : undefined}
        />
        {errors.date && <span className="hata-metni">{errors.date}</span>}
      </div>

      <div className="alan">
        <label htmlFor="time">Saat</label>
        <input
          id="time"
          type="time"
          name="time"
          value={formData.time}
          onChange={handleChange}
          aria-invalid={errors.time ? true : undefined}
        />
        {errors.time && <span className="hata-metni">{errors.time}</span>}
      </div>

      <div className="alan">
        <label htmlFor="location">Yer</label>
        <input
          id="location"
          type="text"
          name="location"
          value={formData.location}
          onChange={handleChange}
          aria-invalid={errors.location ? true : undefined}
        />
        {errors.location && <span className="hata-metni">{errors.location}</span>}
      </div>

      <div className="alan">
        <label htmlFor="capacity">Kontenjan</label>
        <input
          id="capacity"
          type="number"
          name="capacity"
          value={formData.capacity}
          onChange={handleChange}
          aria-invalid={errors.capacity ? true : undefined}
        />
        {errors.capacity && <span className="hata-metni">{errors.capacity}</span>}
      </div>

      <div className="alan">
        <label htmlFor="description">Açıklama</label>
        <textarea
          id="description"
          name="description"
          value={formData.description}
          onChange={handleChange}
          rows={4}
          aria-invalid={errors.description ? true : undefined}
        />
        {errors.description && <span className="hata-metni">{errors.description}</span>}
      </div>

      <button type="submit">{submitText}</button>
    </form>
  );
}

export default EventForm;