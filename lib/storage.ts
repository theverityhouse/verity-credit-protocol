"use client";
import { initialState, ProtocolState } from "./types";
export const STORAGE_KEY = "verity.credit-protocol.v1";
export function loadState(): ProtocolState { if (typeof window === "undefined") return initialState; try { const raw=localStorage.getItem(STORAGE_KEY); return raw ? { ...initialState, ...JSON.parse(raw) } : initialState; } catch { return initialState; } }
export function saveState(state: ProtocolState) { localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...state, updatedAt:new Date().toISOString() })); }
export function resetState() { localStorage.removeItem(STORAGE_KEY); }
