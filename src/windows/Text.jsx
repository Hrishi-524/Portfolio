import React from 'react'
import WindowWrapper from '#hoc/WindowWrapper'
import WindowControls from '#components/WindowControls'
import useWindowStore from '#store/window'

const Text = () => {
    const { windows } = useWindowStore()
    const data = windows.txtfile.data

    if (!data) return null

    const { name, image, subtitle, description } = data

    return (
        <>
            <div id="window-header">
                <WindowControls target="txtfile" />
                <h2>{name}</h2>
            </div>

            <div id="txtfile-content">
                {image && (
                    <img
                        src={image}
                        alt={name}
                        id="txtfile-image"
                    />
                )}

                <div id="txtfile-body">
                    {subtitle && (
                        <h3 id="txtfile-subtitle">{subtitle}</h3>
                    )}

                    {Array.isArray(description) && description.map((para, i) => (
                        <p key={i}>{para}</p>
                    ))}
                </div>
            </div>
        </>
    )
}

const TextWindow = WindowWrapper(Text, 'txtfile')

export default TextWindow
