import { create } from "zustand";
import { immer } from "zustand/middleware/immer";
import { INITIAL_Z_INDEX, WINDOW_CONFIG } from "#constants/index.js";

const useWindowStore = create(
    immer((set) => ({
        windows: WINDOW_CONFIG,
        nextZIndex: INITIAL_Z_INDEX + 1,

        // ── fixed single-instance windows ──────────────────────────────────
        openWindow: (windowKey, data = null) =>
            set((state) => {
                const win = state.windows[windowKey];
                if (!win) return;
                win.isOpen = true;
                win.isMinimized = false;
                if (data !== null) {
                    win.data = data;
                }
                win.zIndex = state.nextZIndex;
                state.nextZIndex += 1;
            }),

        closeWindow: (windowKey) =>
            set((state) => {
                const win = state.windows[windowKey];
                if (!win) return;
                win.isOpen = false;
                win.isMinimized = false;
                win.isFullScreen = false;
                win.data = null;
                win.zIndex = state.nextZIndex;
                state.nextZIndex += 1;
            }),

        focusWindow: (windowKey) =>
            set((state) => {
                const win = state.windows[windowKey];
                if (!win) return;
                win.zIndex = state.nextZIndex;
                state.nextZIndex += 1;
            }),
        
        minimizeWindow: (windowKey) =>
            set((state) => {
                const win = state.windows[windowKey];
                if (!win) return;
                win.isMinimized = true;
            }),

        toggleFullScreen: (windowKey) =>
            set((state) => {
                const win = state.windows[windowKey];
                if (!win) return;
                win.isFullScreen = !win.isFullScreen;
            }),
        
        restoreWindow: (windowKey) =>
            set((state) => {
                const win = state.windows[windowKey];
                if (!win) return;
                win.isMinimized = false;
                win.isOpen = true;
                win.zIndex = state.nextZIndex;
                state.nextZIndex += 1;
            }),

        // ── dynamic multi-instance image windows ───────────────────────────
        imgWindows: [],

        openImageWindow: (data) =>
            set((state) => {
                state.imgWindows.push({
                    id: Date.now(),
                    zIndex: state.nextZIndex,
                    data,
                    isMinimized: false,
                    isFullScreen: false,
                });
                state.nextZIndex += 1;
            }),

        closeImageWindow: (id) =>
            set((state) => {
                state.imgWindows = state.imgWindows.filter((w) => w.id !== id);
            }),

        focusImageWindow: (id) =>
            set((state) => {
                const win = state.imgWindows.find((w) => w.id === id);
                if (!win) return;
                win.zIndex = state.nextZIndex;
                state.nextZIndex += 1;
            }),

        minimizeImageWindow: (id) =>
            set((state) => {
                const win = state.imgWindows.find((w) => w.id === id);
                if (!win) return;
                win.isMinimized = true;
            }),

        restoreImageWindow: (id) =>
            set((state) => {
                const win = state.imgWindows.find((w) => w.id === id);
                if (!win) return;
                win.isMinimized = false;
                win.zIndex = state.nextZIndex;
                state.nextZIndex += 1;
            }),

        toggleImageFullScreen: (id) =>
            set((state) => {
                const win = state.imgWindows.find((w) => w.id === id);
                if (!win) return;
                win.isFullScreen = !win.isFullScreen;
            }),
    })));

export default useWindowStore;
