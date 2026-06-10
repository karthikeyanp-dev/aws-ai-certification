import { useState } from 'react';
import { Check, Copy } from 'lucide-react';

export function CodeBlock({ code, language = '' }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative group my-4">
      <button
        onClick={handleCopy}
        className="absolute top-2 right-2 p-1.5 rounded bg-gray-700/80 opacity-0 group-hover:opacity-100 transition-opacity hover:bg-gray-600 text-gray-300"
        title="Copy code"
      >
        {copied ? <Check size={14} className="text-green-400" /> : <Copy size={14} />}
      </button>
      {language && (
        <div className="absolute top-2 left-3 text-xs text-gray-500 font-mono">
          {language}
        </div>
      )}
      <pre className={`${language ? 'pt-8' : ''}`}>
        <code>{code}</code>
      </pre>
    </div>
  );
}
