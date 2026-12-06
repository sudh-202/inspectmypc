"use client";

import { useEffect, useMemo, useState, useSyncExternalStore } from "react";

/**
 * A tiny external store. Each tool keeps its workers, timers and GPU contexts
 * in a plain class that extends this, and React reads immutable snapshots
 * through useSyncExternalStore. That keeps measurement code out of effects.
 */
export class Store<S extends object> {
  private listeners = new Set<() => void>();
  protected state: S;
  private readonly initial: S;
  constructor(initial: S) {
    this.state = initial;
    this.initial = initial;
  }
  subscribe = (cb: () => void) => {
    this.listeners.add(cb);
    return () => {
      this.listeners.delete(cb);
    };
  };
  getSnapshot = () => this.state;
  getServerSnapshot = () => this.initial;
  protected set(patch: Partial<S>) {
    this.state = { ...this.state, ...patch };
    this.listeners.forEach((l) => l());
  }
  /** Stop whatever is running and release workers, contexts and locks. Safe to call twice. */
  dispose(): void {}
}

/** Create one store per mounted component, read its state, and dispose it on unmount. */
export function useBenchStore<T extends Store<object>>(create: () => T): [T, ReturnType<T["getSnapshot"]>] {
  const [store] = useState(create);
  const state = useSyncExternalStore(store.subscribe, store.getSnapshot, store.getServerSnapshot) as ReturnType<T["getSnapshot"]>;
  useEffect(() => () => store.dispose(), [store]);
  return [store, state];
}

/* ---------- Run history in localStorage ---------- */

const EVENT = "imp-bench-history";

function subscribeHistory(cb: () => void) {
  window.addEventListener(EVENT, cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener(EVENT, cb);
    window.removeEventListener("storage", cb);
  };
}

function readRaw(key: string): string | null {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function parse<T>(raw: string | null): T[] {
  try {
    const v: unknown = JSON.parse(raw ?? "[]");
    return Array.isArray(v) ? (v as T[]) : [];
  } catch {
    return [];
  }
}

/** Add a run to the front of a saved list, keeping the newest `keep` entries. */
export function pushHistory<T>(key: string, item: T, keep = 10) {
  try {
    const next = [item, ...parse<T>(readRaw(key))].slice(0, keep);
    localStorage.setItem(key, JSON.stringify(next));
    window.dispatchEvent(new Event(EVENT));
  } catch {
    /* Storage blocked or full: history just won't persist. */
  }
}

export function clearHistory(key: string) {
  try {
    localStorage.removeItem(key);
    window.dispatchEvent(new Event(EVENT));
  } catch {
    /* ignore */
  }
}

/** The saved runs for one tool, newest first. Empty on the server and until mounted. */
export function useHistory<T>(key: string): T[] {
  const raw = useSyncExternalStore(subscribeHistory, () => readRaw(key), () => null);
  return useMemo(() => parse<T>(raw), [raw]);
}
