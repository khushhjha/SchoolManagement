'use client';

import { useForm } from 'react-hook-form';
import { useState, useEffect } from 'react';

export default function AddSchool() {
  const { register, handleSubmit, formState: { errors }, reset, watch } = useForm();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [imagePreview, setImagePreview] = useState(null);
  
  const watchImage = watch('image');
  
  useEffect(() => {
    if (watchImage && watchImage[0]) {
      const file = watchImage[0];
      const reader = new FileReader();
      reader.onloadend = () => setImagePreview(reader.result);
      reader.readAsDataURL(file);
    } else {
      setImagePreview(null);
    }
  }, [watchImage]);

  const onSubmit = async (data) => {
    setIsSubmitting(true);
    setSuccess(false);

    const formData = new FormData();
    Object.keys(data).forEach(key => {
      if (key === 'image' && data[key][0]) {
        formData.append(key, data[key][0]);
      } else if (key !== 'image') {
        formData.append(key, data[key]);
      }
    });

    try {
      const response = await fetch('/api/schools', {
        method: 'POST',
        body: formData,
      });

      if (response.ok) {
        setSuccess(true);
        reset();
        setImagePreview(null);
        setTimeout(() => setSuccess(false), 5000);
      } else {
        alert('Failed to add school');
      }
    } catch (error) {
      alert('Error adding school');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="container">
      <div className="page-header">
        <h1>Add New School</h1>
        <p className="subtitle">Fill in the details to add a school to our directory</p>
      </div>
      
      <div className="form-container">
        {success && (
          <div className="success">
            🎉 School added successfully!
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="form-group">
            <label>School Name</label>
            <input
              type="text"
              {...register('name', { required: 'School name is required' })}
            />
            {errors.name && <div className="error">{errors.name.message}</div>}
          </div>

          <div className="form-group">
            <label>Address</label>
            <textarea
              rows="3"
              {...register('address', { required: 'Address is required' })}
            />
            {errors.address && <div className="error">{errors.address.message}</div>}
          </div>

          <div className="form-group">
            <label>City</label>
            <input
              type="text"
              {...register('city', { required: 'City is required' })}
            />
            {errors.city && <div className="error">{errors.city.message}</div>}
          </div>

          <div className="form-group">
            <label>State</label>
            <input
              type="text"
              {...register('state', { required: 'State is required' })}
            />
            {errors.state && <div className="error">{errors.state.message}</div>}
          </div>

          <div className="form-group">
            <label>Contact Number</label>
            <input
              type="tel"
              {...register('contact', {
                required: 'Contact number is required',
                pattern: {
                  value: /^[0-9]{10}$/,
                  message: 'Please enter a valid 10-digit phone number'
                }
              })}
            />
            {errors.contact && <div className="error">{errors.contact.message}</div>}
          </div>

          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              {...register('email_id', {
                required: 'Email is required',
                pattern: {
                  value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                  message: 'Please enter a valid email address'
                }
              })}
            />
            {errors.email_id && <div className="error">{errors.email_id.message}</div>}
          </div>

          <div className="form-group">
            <label>School Image</label>
            <div className="image-upload-container">
              <input
                type="file"
                accept="image/*"
                {...register('image')}
                className="image-input"
                id="image-upload"
              />
              <label htmlFor="image-upload" className="image-upload-label">
                {imagePreview ? (
                  <div className="image-preview">
                    <img src={imagePreview} alt="Preview" className="preview-img" />
                    <div className="image-overlay">
                      <span>📷 Change Image</span>
                    </div>
                  </div>
                ) : (
                  <div className="upload-placeholder">
                    <span className="upload-icon">📷</span>
                    <span className="upload-text">Click to upload school image</span>
                    <span className="upload-hint">PNG, JPG up to 10MB</span>
                  </div>
                )}
              </label>
            </div>
          </div>

          <button 
            type="submit" 
            className="btn"
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Adding...' : 'Add School'}
          </button>
        </form>
      </div>
    </div>
  );
}