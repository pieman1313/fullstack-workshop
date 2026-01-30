import ReactMarkdown from 'react-markdown';

interface MarkdownContentProps {
  content: string;
}

export function MarkdownContent({ content }: MarkdownContentProps) {
  return (
    <div className="markdown-content text-left">
      <ReactMarkdown
        components={{
          h1: ({ children }) => <h1 className="text-3xl font-bold mb-4 text-gray-900 dark:text-white">{children}</h1>,
          h2: ({ children }) => <h2 className="text-2xl font-bold mb-3 text-gray-900 dark:text-white">{children}</h2>,
          h3: ({ children }) => <h3 className="text-xl font-bold mb-2 text-gray-900 dark:text-white">{children}</h3>,
          p: ({ children }) => <p className="mb-4 text-lg leading-relaxed text-gray-700 dark:text-gray-300">{children}</p>,
          ul: ({ children }) => <ul className="mb-4 list-disc list-inside space-y-2 text-gray-700 dark:text-gray-300">{children}</ul>,
          ol: ({ children }) => <ol className="mb-4 list-decimal list-inside space-y-2 text-gray-700 dark:text-gray-300">{children}</ol>,
          li: ({ children }) => <li className="text-lg">{children}</li>,
          code: ({ children }) => <code className="px-2 py-1 bg-gray-100 dark:bg-gray-700 rounded text-sm font-mono text-gray-900 dark:text-gray-100">{children}</code>,
          pre: ({ children }) => <pre className="mb-4 p-4 bg-gray-100 dark:bg-gray-800 rounded-lg overflow-x-auto text-sm">{children}</pre>,
          strong: ({ children }) => <strong className="font-bold text-gray-900 dark:text-white">{children}</strong>,
          em: ({ children }) => <em className="italic">{children}</em>,
          a: ({ href, children }) => <a href={href} className="text-blue-600 dark:text-blue-400 hover:underline" target="_blank" rel="noopener noreferrer">{children}</a>,
          blockquote: ({ children }) => <blockquote className="mb-4 pl-4 border-l-4 border-gray-300 dark:border-gray-600 italic text-gray-600 dark:text-gray-400">{children}</blockquote>,
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}

