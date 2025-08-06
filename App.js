import React, { useState } from 'react';


const MessageModal = ({ message, onClose }) => {
  if (!message) return null;

  return (
    <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white p-6 rounded-lg shadow-xl max-w-sm w-full text-center">
        <p className="text-lg font-semibold text-gray-800 mb-4">{message}</p>
        <button
          onClick={onClose}
          className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg shadow-md transition duration-300 ease-in-out transform hover:scale-105"
        >
          OK
        </button>
      </div>
    </div>
  );
};


const ExampleComponent = ({ showMessage }) => {
  const handleClick = () => {
    console.log('Example button clicked! This action can be logged by middleware.');
    showMessage('Check the console for the logged message!');
  };

  return (
    <button
      onClick={handleClick}
      className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg shadow-md transition duration-300 ease-in-out transform hover:scale-105"
    >
      Click Me to Log
    </button>
  );
};

const UrlForm = ({ showMessage }) => {
  const [url, setUrl] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (url.trim()) {
      console.log(`URL submitted for shortening: ${url}. This action can be logged by middleware.`);
      showMessage(`URL "${url}" submitted! Check the console.`);
      setUrl(''); 
    } else {
      showMessage('Please enter a URL.');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col space-y-4">
      <input
        type="url"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        placeholder="Enter URL to shorten (e.g., https://example.com)"
        className="p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        required
      />
      <button
        type="submit"
        className="bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded-lg shadow-md transition duration-300 ease-in-out transform hover:scale-105"
      >
        Shorten URL
      </button>
    </form>
  );
};


function App() {
  const [modalMessage, setModalMessage] = useState('');

  const showMessage = (message) => {
    setModalMessage(message);
  };

  const closeModal = () => {
    setModalMessage('');
  };

  return (
   
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4 sm:p-6 md:p-8 lg:p-12 font-inter">
      <div className="bg-white p-6 sm:p-8 md:p-10 rounded-xl shadow-2xl w-full max-w-md">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-800 mb-6 text-center">
          Logging Middleware Test
        </h1>

        <section className="mb-8">
          <h2 className="text-2xl sm:text-3xl font-semibold text-gray-700 mb-4 text-center">
             Example Logger Button
          </h2>
          <div className="flex justify-center">
            <ExampleComponent showMessage={showMessage} />
          </div>
        </section>

        <section>
          <h2 className="text-2xl sm:text-3xl font-semibold text-gray-700 mb-4 text-center">
             URL Shortener Logger
          </h2>
          <UrlForm showMessage={showMessage} />
        </section>
      </div>
      <MessageModal message={modalMessage} onClose={closeModal} />
    </div>
  );
}

export default App;
