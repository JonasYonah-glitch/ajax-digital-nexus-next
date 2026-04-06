'use client';

import { Suspense, lazy, ComponentProps } from 'react';
import { SolarIcon } from '@/components/ui/Icon';

// Lazy load the heavy MDEditor library
const MDEditor = lazy(() => import('@uiw/react-md-editor').then(mod => ({ default: mod.default })));

type MDEditorProps = ComponentProps<typeof MDEditor>;

interface LazyMDEditorProps extends Omit<MDEditorProps, 'ref'> {
  value: string;
  onChange: (value: string | undefined) => void;
  height?: number;
}

function EditorFallback() {
  return (
    <div className="flex items-center justify-center h-[400px] bg-ajax-surface dark:bg-ajax-depth/50 rounded-xl border border-ajax-black/15 dark:border-white/15">
      <div className="flex flex-col items-center gap-3 text-ajax-black/55 dark:text-ajax-white/55">
        <SolarIcon name="loader-2" className="w-8 h-8 animate-spin text-ajax-purple" />
        <span className="text-sm">Carregando editor...</span>
      </div>
    </div>
  );
}

export function LazyMDEditor({ value, onChange, height = 400, ...props }: LazyMDEditorProps) {
  return (
    <Suspense fallback={<EditorFallback />}>
      <MDEditor
        value={value}
        onChange={onChange}
        height={height}
        {...props}
      />
    </Suspense>
  );
}
