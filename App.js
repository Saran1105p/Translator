import React, { useState } from 'react';

// A list of some common languages for the translator
const languages = [
  { code: 'hi', name: 'Hindi' },
  { code: 'ta', name: 'Tamil' },
  { code: 'es', name: 'Spanish' },
  { code: 'fr', name: 'French' },
  { code: 'ja', name: 'Japanese' },
  { code: 'ru', name: 'Russian' },
  { code: 'de', name: 'German' },
  { code: 'it', name: 'Italian' },
  { code: 'ko', name: 'Korean' },
  { code: 'pt', name: 'Portuguese' },
  { code: 'ar', name: 'Arabic' },
  { code: 'zh-CN', name: 'Chinese (Simplified)' },
];

// Main Application Component
function App() {
  // State variables
  const [inputText, setInputText] = useState('');
  const [translatedText, setTranslatedText] = useState('');
  const [targetLanguage, setTargetLanguage] = useState('hi'); // Default to Hindi
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [copied, setCopied] = useState(false);

  // This function is called when the translate button is clicked
  const handleTranslate = async () => {
    // Clear previous results and set loading state
    setTranslatedText('');
    setError(null);
    setIsLoading(true);

    // IMPORTANT: Replace with your actual RapidAPI details
    // 1. Sign up on RapidAPI.com
    // 2. Subscribe to the "Deep Translate API" (or a similar translation API).
    // 3. Find your API key and host on the API's "Endpoints" page.
    const apiKey = '94b3ea71f5mshcfb981d087cb9cfp12a63ajsn597024b5b1e5'; // <-- PASTE YOUR KEY HERE
    const apiHost = 'deep-translate1.p.rapidapi.com'; // <-- REPLACE IF USING A DIFFERENT API HOST

    // Safety check to prevent running with placeholder values
    if (apiKey === 'YOUR_RAPIDAPI_KEY') {
      setError("Please replace 'YOUR_RAPIDAPI_KEY' with your actual key from RapidAPI.");
      setIsLoading(false);
      return;
    }

    const url = `https://${apiHost}/language/translate/v2`;

    const options = {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        'X-RapidAPI-Key': apiKey,
        'X-RapidAPI-Host': apiHost
      },
      body: JSON.stringify({
        q: inputText,
        source: 'en',
        target: targetLanguage
      })
    };

    try {
      const response = await fetch(url, options);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const result = await response.json();
      setTranslatedText(result.data.translations.translatedText);
    } catch (error) {
      console.error("Translation error:", error);
      setError("Failed to translate. Please check your API key, network connection, or try again later.");
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleCopy = () => {
    if (translatedText) {
      const textArea = document.createElement("textarea");
      textArea.value = translatedText;
      textArea.style.position = "fixed";
      document.body.appendChild(textArea);
      textArea.focus();
      textArea.select();
      try {
        document.execCommand('copy');
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      } catch (err) {
        console.error('Failed to copy text: ', err);
      }
      document.body.removeChild(textArea);
    }
  };

  const handleClear = () => {
    setInputText('');
    setTranslatedText('');
    setError(null);
  };

  return (
    <div className="bg-gray-900 min-h-screen flex items-center justify-center font-sans text-white p-4">
      <div className="w-full max-w-2xl bg-gray-800 rounded-2xl shadow-2xl p-6 md:p-8 space-y-6 transform hover:scale-[1.01] transition-transform duration-300">
        
        <div className="text-center">
          <h1 className="text-4xl font-bold text-cyan-400">Text Translator</h1>
          <p className="text-gray-400 mt-2">Translate English to your favorite language instantly.</p>
        </div>

        <div className="space-y-4">
          <div className="relative">
             <textarea
                className="w-full h-40 p-4 pr-10 bg-gray-700 border-2 border-gray-600 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 outline-none transition duration-300 resize-none"
                placeholder="Enter English text here..."
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
              />
              {inputText && (
                <button onClick={handleClear} className="absolute top-3 right-3 text-gray-500 hover:text-white transition-colors duration-300" title="Clear text">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              )}
          </div>
         
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <select
              className="w-full sm:w-auto flex-grow p-3 bg-gray-700 border-2 border-gray-600 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 outline-none transition duration-300"
              value={targetLanguage}
              onChange={(e) => setTargetLanguage(e.target.value)}
            >
              {languages.map((lang) => (
                <option key={lang.code} value={lang.code}>
                  {lang.name}
                </option>
              ))}
            </select>
            <button
              className="w-full sm:w-auto flex items-center justify-center bg-cyan-500 hover:bg-cyan-600 text-gray-900 font-bold py-3 px-6 rounded-lg shadow-lg transition-transform transform hover:scale-105 duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
              onClick={handleTranslate}
              disabled={isLoading || !inputText.trim()}
            >
              {isLoading && (
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-gray-900" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
              )}
              {isLoading ? 'Translating...' : 'Translate'}
            </button>
          </div>
        </div>

        <div className="min-h-[10rem] bg-gray-900/50 rounded-lg p-4 border border-gray-700">
          <div className="flex justify-between items-center mb-2">
            <h2 className="text-lg font-semibold text-cyan-400">Translation:</h2>
            {translatedText && (
                <button onClick={handleCopy} className="bg-gray-700 hover:bg-gray-600 text-cyan-400 font-semibold py-1 px-3 rounded-lg text-sm transition-colors duration-300">
                    {copied ? 'Copied!' : 'Copy'}
                </button>
            )}
          </div>
          {error && <p className="text-red-400">{error}</p>}
          {translatedText && !error && (
            <p className="text-gray-300 whitespace-pre-wrap">{translatedText}</p>
          )}
          {!translatedText && !error && !isLoading &&(
             <p className="text-gray-500">Your translated text will appear here...</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;

