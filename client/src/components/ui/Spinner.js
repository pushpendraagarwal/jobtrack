import React from 'react';

const Spinner = ({ size = 'md', text = '' }) => (
  <div className="spinner-wrapper">
    <div className={`spinner spinner-${size}`} />
    {text && <p className="spinner-text">{text}</p>}
  </div>
);

export default Spinner;
