'use client'
import { useState, useCallback } from 'react'
import { Button } from './ui/Button'
import { cn } from '@/lib/utils'

interface Props {
  onParsed: (csvText: string, filename: string) => void
  loading?: boolean
}

export function UploadZone({ onParsed, loading }: Props) {
  const [dragging, setDragging] = useState(false)
  const [filename, setFilename] = useState<string | null>(null)

  const processFile = useCallback((file: File) => {
    if (!file.name.endsWith('.csv')) {
      alert('Please upload a CSV file exported from YouTube Studio Analytics.')
      return
    }
    setFilename(file.name)
    const reader = new FileReader()
    reader.onload = (e) => onParsed(e.target?.result as string, file.name)
    reader.readAsText(file)
  }, [onParsed])

  const onDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setDragging(false)
    const file = e.dataTransfer.files[0]
    if (file) processFile(file)
  }, [processFile])

  const onInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) processFile(file)
  }

  return (
    <div
      className={cn(
        'relative rounded-2xl border-2 border-dashed transition-all duration-200 p-12 text-center cursor-pointer group',
        dragging ? 'border-indigo-500 bg-indigo-500/5' : 'hover:border-indigo-500/50 hover:bg-white/2'
      )}
      style={{ borderColor: dragging ? '#6366f1' : 'var(--border-subtle)', background: dragging ? undefined : 'var(--bg-card)' }}
      onDragOver={(e) => { e.preventDefault(); setDragging(true) }}
      onDragLeave={() => setDragging(false)}
      onDrop={onDrop}
      onClick={() => document.getElementById('csv-input')?.click()}
    >
      <input id="csv-input" type="file" accept=".csv" className="hidden" onChange={onInputChange} />

      <div className="flex flex-col items-center gap-4">
        <div className={cn(
          'w-16 h-16 rounded-2xl flex items-center justify-center transition-all',
          dragging ? 'bg-indigo-500/20' : 'bg-white/5 group-hover:bg-indigo-500/10'
        )}>
          <svg className={cn('w-8 h-8 transition-colors', dragging ? 'text-indigo-400' : 'text-slate-500 group-hover:text-indigo-400')} fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
          </svg>
        </div>

        {filename ? (
          <div>
            <p className="font-semibold text-indigo-400">{filename}</p>
            <p className="text-xs mt-1" style={{ color: 'var(--text-muted)' }}>Click to replace file</p>
          </div>
        ) : (
          <div>
            <p className="font-semibold text-base" style={{ color: 'var(--text-primary)' }}>
              Drop your YouTube Analytics CSV here
            </p>
            <p className="text-sm mt-1" style={{ color: 'var(--text-muted)' }}>
              or click to browse — supports all YouTube Studio export formats
            </p>
          </div>
        )}

        <div className="flex items-center gap-6 mt-2">
          {['Revenue report', 'Content report', 'Audience report'].map((t) => (
            <span key={t} className="flex items-center gap-1.5 text-xs" style={{ color: 'var(--text-muted)' }}>
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 inline-block" />
              {t}
            </span>
          ))}
        </div>
      </div>

      {loading && (
        <div className="absolute inset-0 rounded-2xl flex items-center justify-center" style={{ background: 'rgba(10,11,15,0.8)' }}>
          <div className="flex flex-col items-center gap-3">
            <svg className="animate-spin h-8 w-8 text-indigo-400" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
            </svg>
            <p className="text-sm font-medium text-indigo-400">Analyzing data…</p>
          </div>
        </div>
      )}
    </div>
  )
}
