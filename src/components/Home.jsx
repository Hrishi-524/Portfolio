import { locations } from '#constants'
import { useGSAP } from '@gsap/react'
import { Draggable } from 'gsap/Draggable'
import clsx from 'clsx'
import React, { useRef } from 'react'
import useWindowStore from '#store/window'
import useLoacationStore from '#store/location'

const projects = locations.work?.children ?? []

const Home = () => {
    const { setActiveLocation } = useLoacationStore()
    const { openWindow } = useWindowStore()
    const listRef = useRef(null)

    useGSAP(() => {
        const el = listRef.current
        if (!el) return
        const instances = Draggable.create(el.querySelectorAll('.folder'))
        return () => instances.forEach((i) => i.kill())
    }, [])

    const handleProjectFinder = (project) => {
        setActiveLocation(project)
        openWindow('finder')
    }

    return (
        <section id="home">
            <ul ref={listRef}>
                {projects.map((project) => (
                    <li
                        key={project.id}
                        className={clsx('group folder', project.windowPosition)}
                        onDoubleClick={() => handleProjectFinder(project)}
                    >
                        <img src="/images/folder.png" alt={project.name} />
                        <p>{project.name}</p>
                    </li>
                ))}
            </ul>
        </section>
    )
}

export default Home