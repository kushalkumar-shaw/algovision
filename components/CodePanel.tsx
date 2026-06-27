import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/cjs/styles/prism';

interface CodePanelProps {
  code: string;
  activeLines?: number[];
}

export default function CodePanel({ code, activeLines = [] }: CodePanelProps) {
  return (
    <div className="bg-slate-900 rounded-xl shadow-sm border border-slate-700 overflow-hidden h-full flex flex-col">
      <div className="bg-slate-800 px-4 py-2 border-b border-slate-700 flex items-center">
        <span className="text-xs font-medium text-slate-400 uppercase tracking-wider">Algorithm Source</span>
      </div>
      <div className="flex-1 overflow-auto p-4 text-sm">
        <SyntaxHighlighter
          language="javascript"
          style={vscDarkPlus}
          customStyle={{ margin: 0, padding: 0, background: 'transparent' }}
          wrapLines={true}
          showLineNumbers={true}
          lineProps={(lineNumber) => {
            const style: React.CSSProperties = { display: 'block' };
            if (activeLines.includes(lineNumber)) {
              style.backgroundColor = 'rgba(99, 102, 241, 0.2)'; // indigo-500 with opacity
              style.borderLeft = '3px solid #6366f1';
              style.paddingLeft = '5px'; // Adjust padding to account for border
            }
            return { style };
          }}
        >
          {code}
        </SyntaxHighlighter>
      </div>
    </div>
  );
}
