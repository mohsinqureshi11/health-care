import React, { useState } from 'react';

const CreateUser = () => {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '' });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('http://localhost:5000/api/users', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const result = await res.json();
      if (res.ok) {
        alert('✅ User created successfully!');
        setFormData({ name: '', email: '', phone: '' }); // clear form
      } else {
        alert(`❌ Failed: ${result.message}`);
      }
    } catch (error) {
      alert('❌ Network error');
      console.error(error);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="p-4 bg-white shadow rounded max-w-md mx-auto">
      <input name="name" value={formData.name} onChange={handleChange} required placeholder="Name" className="w-full mb-2 p-2 border rounded" />
      <input name="email" value={formData.email} onChange={handleChange} required placeholder="Email" className="w-full mb-2 p-2 border rounded" />
      <input name="phone" value={formData.phone} onChange={handleChange} placeholder="Phone" className="w-full mb-2 p-2 border rounded" />
      <button type="submit" className="bg-green-600 text-white px-4 py-2 rounded">Create User</button>
    </form>
  );
};

export default CreateUser;
