import { useCallback, useEffect, useState } from 'react';
import {
  DATA_CHANGED_EVENT,
  createDefaultSettings,
  loadMistakes,
  loadProgress,
  loadSettings,
  saveSettings,
} from '../lib/storage';
import type { AppSettings, MistakeState, ProgressState } from '../lib/types';

function useMounted(): boolean {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return mounted;
}

export function useSettings() {
  const mounted = useMounted();
  const [settings, setSettings] = useState<AppSettings>(() => createDefaultSettings(new Date(0)));

  const refresh = useCallback(() => {
    setSettings(loadSettings());
  }, []);

  useEffect(() => {
    if (!mounted) return;
    refresh();
    const onData = (event: Event) => {
      const detail = (event as CustomEvent<{ key?: string }>).detail;
      if (!detail?.key || detail.key.includes('settings')) refresh();
    };
    window.addEventListener(DATA_CHANGED_EVENT, onData);
    return () => window.removeEventListener(DATA_CHANGED_EVENT, onData);
  }, [mounted, refresh]);

  const updateSettings = useCallback(
    (patch: Partial<Pick<AppSettings, 'scoreSystem' | 'goal' | 'region'>>) => {
      const next = saveSettings(patch);
      setSettings(next);
      return next;
    },
    [],
  );

  return { settings, updateSettings, mounted };
}

export function useProgress() {
  const mounted = useMounted();
  const [progress, setProgress] = useState<ProgressState | null>(null);

  const refresh = useCallback(() => {
    setProgress(loadProgress());
  }, []);

  useEffect(() => {
    if (!mounted) return;
    refresh();
    const onData = (event: Event) => {
      const detail = (event as CustomEvent<{ key?: string }>).detail;
      if (!detail?.key || detail.key.includes('progress')) refresh();
    };
    window.addEventListener(DATA_CHANGED_EVENT, onData);
    return () => window.removeEventListener(DATA_CHANGED_EVENT, onData);
  }, [mounted, refresh]);

  return { progress, mounted, refresh };
}

export function useMistakes() {
  const mounted = useMounted();
  const [mistakes, setMistakes] = useState<MistakeState | null>(null);

  const refresh = useCallback(() => {
    setMistakes(loadMistakes());
  }, []);

  useEffect(() => {
    if (!mounted) return;
    refresh();
    const onData = (event: Event) => {
      const detail = (event as CustomEvent<{ key?: string }>).detail;
      if (!detail?.key || detail.key.includes('mistakes')) refresh();
    };
    window.addEventListener(DATA_CHANGED_EVENT, onData);
    return () => window.removeEventListener(DATA_CHANGED_EVENT, onData);
  }, [mounted, refresh]);

  return { mistakes, mounted, refresh };
}
