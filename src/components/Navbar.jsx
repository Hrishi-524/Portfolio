import dayjs from "dayjs"
import { navLinks, navIcons } from "#constants";
import useWindowStore from "#store/window";

const Navbar = () => {
    const { openWindow, restoreWindow, windows } = useWindowStore()

    const openFromNav = (type) => {
        const win = windows[type]
        if (!win) return

        if (win.isOpen && win.isMinimized) {
            restoreWindow(type)
            return
        }

        openWindow(type)
    }

  return (
    <nav>
        <div>   
            <img src="/images/logo.svg" alt="mac-logo" />
            <p className="font-bold">Hrishi portfolio</p>
            <ul>
                {navLinks.map(({id, name, type}) => (
                    <li key={id} onClick={() => openFromNav(type)}>
                        <p>{ name }</p>
                    </li>
                ))}
            </ul>
        </div> 
        <div>
            <ul>
                {navIcons.map(({id, img}) => (
                    <li key={id}>
                        <img src={img} className="icon-hover" alt={`icon-${id}`} />
                    </li>
                ))}
            </ul>
            <time>{dayjs().format("ddd MMM D h:mm A")}</time>
        </div>
    </nav>
  );
};

export default Navbar;  
