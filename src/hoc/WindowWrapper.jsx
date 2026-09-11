import useWindowStore from '#store/window.js'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import React, { useLayoutEffect, useRef, useEffect } from 'react'
import { Draggable } from 'gsap/Draggable'

gsap.registerPlugin(Draggable)

const MIN_WIDTH = 340
const MIN_HEIGHT = 240

const HANDLES = [
    { id: 'n', cursor: 'n-resize', style: { top: 0, left: 4, right: 4, height: 6 } },
    { id: 's', cursor: 's-resize', style: { bottom: 0, left: 4, right: 4, height: 6 } },
    { id: 'e', cursor: 'e-resize', style: { right: 0, top: 4, bottom: 4, width: 6 } },
    { id: 'w', cursor: 'w-resize', style: { left: 0, top: 4, bottom: 4, width: 6 } },
    { id: 'ne', cursor: 'ne-resize', style: { top: 0, right: 0, width: 12, height: 12 } },
    { id: 'nw', cursor: 'nw-resize', style: { top: 0, left: 0, width: 12, height: 12 } },
    { id: 'se', cursor: 'se-resize', style: { bottom: 0, right: 0, width: 12, height: 12 } },
    { id: 'sw', cursor: 'sw-resize', style: { bottom: 0, left: 0, width: 12, height: 12 } },
]

const getMainBounds = () => {
    const main = document.querySelector('main')
    if (main) {
        return { width: main.clientWidth, height: main.clientHeight }
    }

    return { width: window.innerWidth, height: window.innerHeight }
}

const getMainElement = () => document.querySelector('main')

const clamp = (value, min, max) => Math.min(Math.max(value, min), max)

const WindowWrapper = (Component, windowKey) => {
    const Wrapped = (props) => {
        const { focusWindow, windows } = useWindowStore()
        const { isOpen, zIndex, isMinimized, isFullScreen } = windows[windowKey]

        const ref = useRef(null)
        const draggable = useRef(null)
        const sizeRef = useRef({ w: 600, h: 420, x: 120, y: 80 })

        // Open animation
        useGSAP(() => {
            const el = ref.current
            if (!el || !isOpen) return

            el.style.display = 'block'

            gsap.set(el, {
                width: sizeRef.current.w,
                height: sizeRef.current.h,
                x: sizeRef.current.x,
                y: sizeRef.current.y,
            })

            gsap.fromTo(
                el,
                { scale: 0.82, opacity: 0 },
                { scale: 1, opacity: 1, duration: 0.18, ease: 'power2.out' }
            )
        }, [isOpen])

        // Minimize animation
        useGSAP(() => {
            const el = ref.current
            if (!el) return

            if (isMinimized) {
                sizeRef.current.x = gsap.getProperty(el, 'x')
                sizeRef.current.y = gsap.getProperty(el, 'y')

                const bounds = getMainBounds()
                gsap.to(el, {
                    scale: 0.15,
                    opacity: 0,
                    y: bounds.height,
                    x: bounds.width / 2,
                    duration: 0.28,
                    ease: 'power2.in',
                    onComplete: () => {
                        el.style.display = 'none'
                        gsap.set(el, { scale: 1, opacity: 1 })
                    },
                })
            } else if (isOpen) {
                // Restore from minimized state to the last known window geometry.
                el.style.display = 'block'
                gsap.to(el, {
                    x: sizeRef.current.x,
                    y: sizeRef.current.y,
                    width: sizeRef.current.w,
                    height: sizeRef.current.h,
                    duration: 0.2,
                    ease: 'power2.out',
                })
            }
        }, [isMinimized, isOpen])

        // Fullscreen toggle
        useGSAP(() => {
            const el = ref.current
            if (!el) return

            if (isFullScreen) {
                sizeRef.current.x = gsap.getProperty(el, 'x')
                sizeRef.current.y = gsap.getProperty(el, 'y')
                sizeRef.current.w = el.offsetWidth
                sizeRef.current.h = el.offsetHeight

                const bounds = getMainBounds()
                gsap.to(el, {
                    x: 0,
                    y: 0,
                    width: bounds.width,
                    height: bounds.height,
                    duration: 0.22,
                    ease: 'power2.out',
                })

                draggable.current?.disable()
            } else {
                gsap.to(el, {
                    x: sizeRef.current.x,
                    y: sizeRef.current.y,
                    width: sizeRef.current.w,
                    height: sizeRef.current.h,
                    duration: 0.22,
                    ease: 'power2.out',
                })

                draggable.current?.enable()
            }
        }, [isFullScreen])

        // Keep maximized windows in sync with viewport/main size changes
        useEffect(() => {
            const el = ref.current
            if (!el || !isFullScreen) return

            const handleResize = () => {
                const bounds = getMainBounds()
                gsap.set(el, { x: 0, y: 0, width: bounds.width, height: bounds.height })
            }

            window.addEventListener('resize', handleResize)
            return () => window.removeEventListener('resize', handleResize)
        }, [isFullScreen])

        // Draggable behavior
        useGSAP(() => {
            const el = ref.current
            if (!el) return

            const trigger = el.querySelector('#window-header')
                ?? el.querySelector('.window-header')
                ?? el

            const [instance] = Draggable.create(el, {
                trigger,
                bounds: getMainElement() ?? undefined,
                ignore: '#window-controls, #window-controls *',
                onPress(e) {
                    const controls = el.querySelector('#window-controls')
                        ?? el.querySelector('.window-controls')
                    if (controls?.contains(e.target)) return
                    focusWindow(windowKey)
                },
                onDragEnd() {
                    const bounds = getMainBounds()
                    const maxX = Math.max(0, bounds.width - el.offsetWidth)
                    const maxY = Math.max(0, bounds.height - el.offsetHeight)
                    const nextX = clamp(this.x, 0, maxX)
                    const nextY = clamp(this.y, 0, maxY)

                    gsap.set(el, { x: nextX, y: nextY })
                    sizeRef.current.x = nextX
                    sizeRef.current.y = nextY
                },
            })

            draggable.current = instance
            return () => instance.kill()
        }, [])

        // Resize handles
        useEffect(() => {
            const el = ref.current
            if (!el) return

            const handleEls = el.querySelectorAll('[data-resize]')
            const instances = []

            handleEls.forEach((handle) => {
                const dir = handle.dataset.resize
                let startPointerX
                let startPointerY
                let startW
                let startH
                let startElX
                let startElY

                const [inst] = Draggable.create(handle, {
                    onPress(e) {
                        e.stopPropagation()
                        focusWindow(windowKey)
                        startPointerX = this.pointerX
                        startPointerY = this.pointerY
                        startW = el.offsetWidth
                        startH = el.offsetHeight
                        startElX = gsap.getProperty(el, 'x')
                        startElY = gsap.getProperty(el, 'y')
                    },
                    onDrag() {
                        const dx = this.pointerX - startPointerX
                        const dy = this.pointerY - startPointerY

                        let newW = startW
                        let newH = startH
                        let newX = startElX
                        let newY = startElY
                        const bounds = getMainBounds()

                        if (dir.includes('e')) newW = Math.max(MIN_WIDTH, startW + dx)
                        if (dir.includes('w')) {
                            newW = Math.max(MIN_WIDTH, startW - dx)
                            newX = startElX + (startW - newW)
                        }
                        if (dir.includes('s')) newH = Math.max(MIN_HEIGHT, startH + dy)
                        if (dir.includes('n')) {
                            newH = Math.max(MIN_HEIGHT, startH - dy)
                            newY = startElY + (startH - newH)
                        }

                        const maxX = Math.max(0, bounds.width - newW)
                        const maxY = Math.max(0, bounds.height - newH)
                        newX = clamp(newX, 0, maxX)
                        newY = clamp(newY, 0, maxY)
                        newW = Math.min(newW, bounds.width - newX)
                        newH = Math.min(newH, bounds.height - newY)

                        gsap.set(el, { width: newW, height: newH, x: newX, y: newY })
                        sizeRef.current = { w: newW, h: newH, x: newX, y: newY }
                    },
                })

                instances.push(inst)
            })

            return () => instances.forEach((i) => i.kill())
        }, [])

        // Display toggle
        useLayoutEffect(() => {
            const el = ref.current
            if (!el) return
            if (!isMinimized) {
                el.style.display = isOpen ? 'block' : 'none'
            }
        }, [isOpen, isMinimized])

        return (
            <section
                id={windowKey}
                ref={ref}
                style={{
                    zIndex,
                    position: 'absolute',
                    width: sizeRef.current.w,
                    height: sizeRef.current.h,
                    minWidth: MIN_WIDTH,
                    minHeight: MIN_HEIGHT,
                    overflow: 'hidden',
                    boxSizing: 'border-box',
                }}
                className="window-frame"
            >
                <Component {...props} />

                {HANDLES.map(({ id, cursor, style }) => (
                    <div
                        key={id}
                        data-resize={id}
                        style={{
                            position: 'absolute',
                            cursor,
                            zIndex: 40,
                            pointerEvents: 'auto',
                            ...style,
                        }}
                    />
                ))}
            </section>
        )
    }

    Wrapped.displayName = `WindowWrapper(${Component.displayName || Component.name || 'Component'})`
    return Wrapped
}

export default WindowWrapper
