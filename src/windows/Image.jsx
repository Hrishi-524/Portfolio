import React, { useRef, useEffect } from 'react'
import { useGSAP } from '@gsap/react'
import { Draggable } from 'gsap/Draggable'
import gsap from 'gsap'
import useWindowStore from '#store/window'

gsap.registerPlugin(Draggable)

const MIN_WIDTH = 420
const MIN_HEIGHT = 300

const getMainBounds = () => {
    const main = document.querySelector('main')
    if (main) {
        return { width: main.clientWidth, height: main.clientHeight }
    }

    return { width: window.innerWidth, height: window.innerHeight }
}

const getMainElement = () => document.querySelector('main')

const clamp = (value, min, max) => Math.min(Math.max(value, min), max)

const ImageWindow = ({ id }) => {
    const {
        imgWindows,
        closeImageWindow,
        focusImageWindow,
        minimizeImageWindow,
        restoreImageWindow,
        toggleImageFullScreen,
    } = useWindowStore()
    const win = imgWindows.find((w) => w.id === id)
    const ref = useRef(null)
    const draggable = useRef(null)
    const sizeRef = useRef({ w: 640, h: 440, x: 180, y: 80 })

    // Entrance and restore visibility
    useGSAP(() => {
        const el = ref.current
        if (!el || !win) return

        if (!win.isMinimized) {
            el.style.display = 'block'
            gsap.set(el, {
                width: sizeRef.current.w,
                height: sizeRef.current.h,
                x: sizeRef.current.x,
                y: sizeRef.current.y,
            })
            gsap.fromTo(
                el,
                { scale: 0.9, opacity: 0 },
                { scale: 1, opacity: 1, duration: 0.15, ease: 'power2.out' }
            )
        }
    }, [win?.id, win?.isMinimized])

    // Draggable window behavior
    useGSAP(() => {
        const el = ref.current
        if (!el) return

        const trigger = el.querySelector('#window-header') ?? el
        const [instance] = Draggable.create(el, {
            trigger,
            bounds: getMainElement() ?? undefined,
            ignore: '#window-controls, #window-controls *',
            onPress(e) {
                const controls = el.querySelector('#window-controls')
                if (controls?.contains(e.target)) return
                focusImageWindow(id)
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

    // Minimize animation
    useGSAP(() => {
        const el = ref.current
        if (!el || !win?.isMinimized) return

        sizeRef.current.x = gsap.getProperty(el, 'x')
        sizeRef.current.y = gsap.getProperty(el, 'y')

        const bounds = getMainBounds()
        gsap.to(el, {
            scale: 0.2,
            opacity: 0.8,
            y: bounds.height - 80,
            x: 20,
            duration: 0.22,
            ease: 'power2.in',
        })
    }, [win?.isMinimized])

    // Fullscreen toggle
    useGSAP(() => {
        const el = ref.current
        if (!el || !win) return

        if (win.isFullScreen) {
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
    }, [win?.isFullScreen])

    // Keep maximized image windows sized to content area
    useEffect(() => {
        const el = ref.current
        if (!el || !win?.isFullScreen) return

        const handleResize = () => {
            const bounds = getMainBounds()
            gsap.set(el, { x: 0, y: 0, width: bounds.width, height: bounds.height })
        }

        window.addEventListener('resize', handleResize)
        return () => window.removeEventListener('resize', handleResize)
    }, [win?.isFullScreen])

    if (!win) return null

    const { zIndex, data } = win
    const { name, imageUrl } = data

    const onClose = (e) => {
        e.stopPropagation()
        closeImageWindow(id)
    }

    const onMinimize = (e) => {
        e.stopPropagation()
        minimizeImageWindow(id)
    }

    const onMaximize = (e) => {
        e.stopPropagation()
        toggleImageFullScreen(id)
    }

    const onWindowMouseDown = () => {
        if (win.isMinimized) {
            restoreImageWindow(id)
            focusImageWindow(id)
        }
    }

    return (
        <section
            id="imgfile"
            ref={ref}
            onMouseDown={onWindowMouseDown}
            style={{
                zIndex,
                position: 'absolute',
                width: sizeRef.current.w,
                height: sizeRef.current.h,
                minWidth: MIN_WIDTH,
                minHeight: MIN_HEIGHT,
            }}
        >
            <div id="window-header">
                <div id="window-controls">
                    <div className="close" onClick={onClose} />
                    <div className="minimize" onClick={onMinimize} />
                    <div className="maximize" onClick={onMaximize} />
                </div>
                <p>{name}</p>
            </div>

            <div className="preview">
                <img src={imageUrl} alt={name} />
            </div>
        </section>
    )
}

export default ImageWindow
