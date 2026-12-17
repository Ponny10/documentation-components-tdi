import { useState } from 'react';
import { Clipboard, ClipboardCheck, Code2, Eye, EyeOff } from 'lucide-react';

import { copyToClipboard } from '@/constants/copyToClipboard';

type CodePreviewProps = {
    label: string;
    children: string;
    preview?: React.ReactNode;
};

export const CodePreview = ({ label, children, preview }: CodePreviewProps) => {
    const [copied, setCopied] = useState(false);
    const [showPreview, setShowPreview] = useState(false);

    const handleCopy = async () => {
        try {
            await copyToClipboard(children);
            setCopied(true);
            window.setTimeout(() => setCopied(false), 1500);
        } catch {
            setCopied(false);
        }
    };

    return (
        <div className="overflow-hidden rounded-md border border-slate-300 bg-white dark:border-slate-700 dark:bg-[#0d1117]">
            <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-3 py-2.5 dark:border-slate-700 dark:bg-[#161b22]">
                <span className="text-xs font-medium text-slate-700 dark:text-slate-300">{label}</span>
                <div className="flex items-center gap-1">
                    {preview !== undefined && (
                        <button
                            type="button"
                            onClick={() => setShowPreview((visible) => !visible)}
                            aria-label={showPreview ? 'Ocultar vista previa' : 'Mostrar vista previa'}
                            aria-pressed={showPreview}
                            className="rounded-md p-1.5 text-slate-600 hover:bg-slate-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 dark:text-slate-300 dark:hover:bg-slate-700">
                            {showPreview ? <EyeOff aria-hidden="true" size={16} /> : <Eye aria-hidden="true" size={16} />}
                        </button>
                    )}
                    <button
                        type="button"
                        onClick={handleCopy}
                        aria-label={copied ? 'Código copiado' : 'Copiar código'}
                        className="rounded-md p-1.5 text-slate-600 hover:bg-slate-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 dark:text-slate-300 dark:hover:bg-slate-700">
                        {copied ? <ClipboardCheck aria-hidden="true" size={16} /> : <Clipboard aria-hidden="true" size={16} />}
                    </button>
                </div>
            </div>
            {showPreview ? (
                <div className="border-b border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-[#0d1117]">
                    <p className="mb-3 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                        <Code2 aria-hidden="true" size={14} /> Vista previa
                    </p>
                    {preview}
                </div>
            ) : (
                <pre className="m-0 overflow-x-auto bg-slate-50 p-4 text-sm leading-7 text-slate-800 dark:bg-[#0d1117] dark:text-[#e6edf3]">
                    <code>{children}</code>
                </pre>
            )}
        </div>
    );
};

