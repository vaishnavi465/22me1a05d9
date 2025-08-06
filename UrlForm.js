import React, { useState } from 'react';
import { Log } from '../utils/logger';

function UrlForm() {
  const [url, setUrl] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    await Log(
      'UrlForm:handleSubmit',
      'INFO',
      'UrlForm',
      'URL submitted: ${url}'
    );
    alert('URL submitted: ${url}');
    setUrl('');
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Enter a URL"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        style={{ marginRight: '1rem' }}
      />
      <button type="submit">Submit</button>
    </form>
  );
}

export default UrlForm;

