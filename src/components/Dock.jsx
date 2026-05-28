import React from 'react'
import { motion } from "framer-motion"
import "./dock.scss"

const Dock = ({ windowsState, setWindowsState }) => {

    const dockItems = [
        {
            name: "github",
            icon: "/doc-icons/github.svg",
            action: () => setWindowsState(state => ({ ...state, github: true }))
        },

        {
            name: "note",
            icon: "/doc-icons/note.svg",
            action: () => setWindowsState(state => ({ ...state, note: true }))
        },

        {
            name: "resume",
            icon: "/doc-icons/pdf.svg",
            action: () => setWindowsState(state => ({ ...state, resume: true }))
        },

        {
            name: "calendar",
            icon: "/doc-icons/calender.svg",
            action: () => window.open("https://calendar.google.com/", "_blank")
        },

        {
            name: "spotify",
            icon: "/doc-icons/spotify.svg",
            action: () => setWindowsState(state => ({ ...state, spotify: true }))
        },

        {
            name: "mail",
            icon: "/doc-icons/mail.svg",
            action: () => window.open("mailto:samau@example.com", "_blank")
        },

        {
            name: "linkedin",
            icon: "/doc-icons/link.svg",
            action: () => window.open(
                "https://www.linkedin.com/in/samaudeen-535b91241/",
                "_blank"
            )
        },

        {
            name: "cli",
            icon: "/doc-icons/cli.svg",
            action: () => setWindowsState(state => ({ ...state, cli: true }))
        }
    ]

    return (
        <footer className='dock'>

            {dockItems.map((item) => (

                <motion.div
                    key={item.name}
                    className="icon"
                    onClick={item.action}

                    whileHover={{
                        scale: 1.4,
                        y: -12
                    }}

                    whileTap={{
                        scale: 0.9
                    }}

                    transition={{
                        type: "spring",
                        stiffness: 300
                    }}
                >
                    <img src={item.icon} alt={item.name} />
                </motion.div>

            ))}

        </footer>
    )
}

export default Dock