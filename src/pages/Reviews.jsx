import React from 'react';
import styles from '../App.module.css'; // Refolosim stilurile generale

const Reviews = () => {
  return (
    <div style={{ padding: '40px', maxWidth: '600px', margin: '0 auto', color: '#4a3728' }}>
      <h1 style={{ fontFamily: 'serif' }}>Lasă-ne un gând despre Sahara</h1>
      <p>Ne bucurăm să aflăm cum a fost experiența ta în oaza noastră din Cotroceni.</p>
      
      <form style={{ display: 'flex', flexDirection: 'column', gap: '20px', marginTop: '30px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', textAlign: 'left' }}>
          <label>Numele tău</label>
          <input type="text" style={{ padding: '10px', borderRadius: '4px', border: '1px solid #d2b48c' }} />
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', textAlign: 'left' }}>
          <label>Rating</label>
          <select style={{ padding: '10px', borderRadius: '4px', border: '1px solid #d2b48c' }}>
            <option>⭐⭐⭐⭐⭐ - Excelent</option>
            <option>⭐⭐⭐⭐ - Foarte Bun</option>
            <option>⭐⭐⭐ - Bun</option>
            <option>⭐⭐ - Putea fi mai bine</option>
            <option>⭐ - Nemulțumit</option>
          </select>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', textAlign: 'left' }}>
          <label>Mesajul tău</label>
          <textarea rows="5" style={{ padding: '10px', borderRadius: '4px', border: '1px solid #d2b48c' }} placeholder="Povestește-ne despre cafeaua ta preferată..."></textarea>
        </div>

        <button type="submit" style={{ 
          backgroundColor: '#6f4e37', 
          color: 'white', 
          padding: '12px', 
          border: 'none', 
          borderRadius: '4px',
          cursor: 'pointer',
          fontSize: '16px'
        }}>
          Trimite Review
        </button>
      </form>
    </div>
  );
};

export default Reviews;