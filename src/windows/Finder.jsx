import React from 'react'
import WindowWrapper from '#hoc/WindowWrapper'
import WindowControls from '#components/WindowControls'
import { Search } from 'lucide-react'
import useLoacationStore from '#store/location'
import clsx from 'clsx'
import { locations } from '#constants'
import useWindowStore from '#store/window'

const Finder = () => {
    const { openWindow, openImageWindow } = useWindowStore()
    const { activeLocation, setActiveLocation } = useLoacationStore()

    const openItem = (item) => {
        if(item.fileType  === "pdf") return openWindow('resume')
        if(item.kind === "folder") return setActiveLocation(item)
        if(["fig", "url"].includes(item.fileType) && item.href) return window.open(item.href, "_blank")
        if(item.fileType === "txt") return openWindow('txtfile', {
            name: item.name,
            image: item.image ?? null,
            subtitle: item.subtitle ?? null,
            description: item.description ?? [],
        })
        if(item.fileType === "img") return openImageWindow({
            name: item.name,
            imageUrl: item.imageUrl ?? null,
        })
    }
    const renderList = (name, items) => {
        return (
            <div>
                <h3>{name}</h3>
                <ul>
                    {items.map((item) => (
                        <li 
                            className={clsx(item.id === activeLocation?.id ? 'active' : 'not-active')} 
                            key={item.id} 
                            onClick={() => setActiveLocation(item)}
                        >
                            <img 
                                src={item.icon} 
                                className='w-4' 
                                alt={item.name} 
                            />
                            <p className='text-sm font-medium truncate'>{item.name}</p>
                        </li>
                    ))}
                </ul>
            </div>
        )
    }

    return <>
        <div id="window-header">
            <WindowControls target="finder"/>
            <Search className='icon'/>
        </div>

        <div className="bg-white flex h-full">
            <div className="sidebar">
                {renderList("Favorites", Object.values(locations))}
                {renderList("Work", locations.work.children)}
            </div>
            <ul className="content">
                {activeLocation?.children.map((item) => (
                    <li key={item.id} className={item.position} onClick={() => openItem(item)}>
                        <img src={item.icon} alt={item.name} />
                        <p>{item.name}</p>
                    </li>
                ))}
            </ul>
        </div>

    </>
}

const FinderWindow = WindowWrapper(Finder, "finder")

export default FinderWindow