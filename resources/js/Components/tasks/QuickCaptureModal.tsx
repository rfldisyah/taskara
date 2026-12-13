import { router, usePage } from '@inertiajs/react';
import {
  Calendar,
  Clock,
  Folder,
  Repeat,
  Sparkles,
  Tag,
  X,
} from 'lucide-react';
import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from 'react';
import { Modal } from '@/Components/ui/Modal';
import { PillButton } from '@/Components/ui/PillButton';
import { cn } from '@/lib/cn';
import { parseQuickCapture } from '@/lib/quickCaptureParser';
import { priorityStyle } from '@/lib/tokens';
import type { PageProps } from '@/types';

interface QuickCaptureModalProps {
  open: boolean;
  onClose: () => void;
}

export function QuickCaptureModal({ open, onClose }: QuickCaptureModalProps) {
  const { auth } = usePage<PageProps>().props;
  const projects = auth.projects ?? [];
  const inputRef = useRef<HTMLInputElement>(null);

  const [rawInput, setRawInput] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [dismissed, setDismissed] = useState<{
    date: boolean;
    time: boolean;
    priority: boolean;
    project: boolean;
    recurrence: boolean;
    labels: string[];
  }>({
    date: false,
    time: false,
    priority: false,
    project: false,
    recurrence: false,
    labels: [],
  });

  useEffect(() => {
    if (open) {
      window.setTimeout(() => inputRef.current?.focus(), 40);
    } else {
      setRawInput('');
      setDismissed({
        date: false,
        time: false,
        priority: false,
        project: false,
        recurrence: false,
        labels: [],
      });
    }
  }, [open]);

  const parsed = useMemo(() => parseQuickCapture(rawInput), [rawInput]);

  const effectiveDueDate = dismissed.date ? null : parsed.dueDate;
  const effectiveDueTime = dismissed.time ? null : parsed.dueTime;
  const effectivePriority = dismissed.priority ? null : parsed.priority;
  const effectiveProjectName = dismissed.project ? null : parsed.projectName;
  const effectiveRecurrence = dismissed.recurrence ? null : parsed.recurrenceRule;
  const effectiveLabels = parsed.labels.filter((l) => !dismissed.labels.includes(l));

  const matchedProject = effectiveProjectName
    ? projects.find(
        (p) => p.name.toLowerCase() === effectiveProjectName.toLowerCase(),
      )
    : undefined;

  const submitTask = (keepOpen: boolean) => {
    const title = parsed.title.trim();
    if (!title || submitting) {
      return;
    }

    setSubmitting(true);
    router.post(
      route('tasks.store'),
      {
        title,
        priority: effectivePriority ?? 'medium',
        due_date: effectiveDueDate,
        due_time: effectiveDueTime,
        project_id: matchedProject?.id ?? null,
        project_name: !matchedProject && effectiveProjectName ? effectiveProjectName : null,
        labels: effectiveLabels,
        recurrence_rule: effectiveRecurrence,
      },
      {
        preserveScroll: true,
        onSuccess: () => {
          setRawInput('');
          setDismissed({
            date: false,
            time: false,
            priority: false,
            project: false,
            recurrence: false,
            labels: [],
          });
          if (!keepOpen) {
            onClose();
          } else {
            inputRef.current?.focus();
          }
        },
        onFinish: () => setSubmitting(false),
      },
    );
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      submitTask(e.shiftKey);
    }
  };

  return (
    <Modal open={open} onClose={onClose} title="Quick Capture" maxWidth="lg">
      <div className="space-y-4">
        <div className="rounded-2xl border-2 border-ink bg-canvas p-3 focus-within:bg-surface">
          <input
            ref={inputRef}
            type="text"
            value={rawInput}
            onChange={(e) => setRawInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Contoh: review desain besok jam 3 sore !tinggi #kerja @desain"
            aria-label="Quick Capture tugas"
            className="w-full bg-transparent text-base font-medium text-ink placeholder:text-ink-muted focus:outline-none"
          />

          {/* Live Parsed Chips */}
          {rawInput.trim() ? (
            <div className="mt-3 flex flex-wrap items-center gap-1.5 border-t border-line pt-2.5">
              {effectiveDueDate ? (
                <span className="inline-flex items-center gap-1 rounded-full border border-ink bg-brand-tint px-2.5 py-0.5 text-xs font-semibold text-brand-ink">
                  <Calendar className="h-3 w-3" />
                  {effectiveDueDate}
                  <button
                    type="button"
                    onClick={() => setDismissed((d) => ({ ...d, date: true }))}
                    aria-label="Hapus tanggal"
                    className="ml-0.5 cursor-pointer hover:text-ink"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </span>
              ) : null}

              {effectiveDueTime ? (
                <span className="inline-flex items-center gap-1 rounded-full border border-ink bg-brand-tint px-2.5 py-0.5 text-xs font-semibold text-brand-ink">
                  <Clock className="h-3 w-3" />
                  {effectiveDueTime}
                  <button
                    type="button"
                    onClick={() => setDismissed((d) => ({ ...d, time: true }))}
                    aria-label="Hapus jam"
                    className="ml-0.5 cursor-pointer hover:text-ink"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </span>
              ) : null}

              {effectivePriority ? (
                <span
                  className={cn(
                    'inline-flex items-center gap-1 rounded-full border border-ink px-2.5 py-0.5 text-xs font-semibold text-ink',
                    priorityStyle[effectivePriority].bg,
                  )}
                >
                  {priorityStyle[effectivePriority].label}
                  <button
                    type="button"
                    onClick={() => setDismissed((d) => ({ ...d, priority: true }))}
                    aria-label="Hapus prioritas"
                    className="ml-0.5 cursor-pointer"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </span>
              ) : null}

              {effectiveProjectName ? (
                <span className="inline-flex items-center gap-1 rounded-full border border-ink bg-butter px-2.5 py-0.5 text-xs font-semibold text-ink">
                  <Folder className="h-3 w-3" />
                  {matchedProject
                    ? `${matchedProject.icon ? `${matchedProject.icon} ` : ''}${matchedProject.name}`
                    : `Proyek baru: #${effectiveProjectName}`}
                  <button
                    type="button"
                    onClick={() => setDismissed((d) => ({ ...d, project: true }))}
                    aria-label="Hapus proyek"
                    className="ml-0.5 cursor-pointer"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </span>
              ) : null}

              {effectiveLabels.map((label) => (
                <span
                  key={label}
                  className="inline-flex items-center gap-1 rounded-full border border-ink bg-sky px-2.5 py-0.5 text-xs font-semibold text-ink"
                >
                  <Tag className="h-3 w-3" />@{label}
                  <button
                    type="button"
                    onClick={() =>
                      setDismissed((d) => ({ ...d, labels: [...d.labels, label] }))
                    }
                    aria-label={`Hapus label ${label}`}
                    className="ml-0.5 cursor-pointer"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </span>
              ))}

              {parsed.recurrenceLabel && effectiveRecurrence ? (
                <span className="inline-flex items-center gap-1 rounded-full border border-ink bg-sage px-2.5 py-0.5 text-xs font-semibold text-ink">
                  <Repeat className="h-3 w-3" />
                  {parsed.recurrenceLabel}
                  <button
                    type="button"
                    onClick={() => setDismissed((d) => ({ ...d, recurrence: true }))}
                    aria-label="Hapus pengulangan"
                    className="ml-0.5 cursor-pointer"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </span>
              ) : null}
            </div>
          ) : null}
        </div>

        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div className="flex items-center gap-1.5 text-xs text-ink-muted">
            <Sparkles className="h-3.5 w-3.5 text-brand-strong" />
            <span>
              <kbd className="rounded border border-line bg-canvas-sunken px-1.5 py-0.5 font-mono text-[11px]">
                Enter
              </kbd>{' '}
              simpan •{' '}
              <kbd className="rounded border border-line bg-canvas-sunken px-1.5 py-0.5 font-mono text-[11px]">
                Shift+Enter
              </kbd>{' '}
              lanjut tambah
            </span>
          </div>

          <div className="flex justify-end gap-2">
            <PillButton variant="secondary" size="sm" onClick={onClose}>
              Batal
            </PillButton>
            <PillButton
              size="sm"
              disabled={!parsed.title.trim() || submitting}
              onClick={() => submitTask(false)}
            >
              {submitting ? 'Menyimpan...' : 'Simpan Tugas'}
            </PillButton>
          </div>
        </div>
      </div>
    </Modal>
  );
}
