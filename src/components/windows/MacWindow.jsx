import React from 'react'
import { Rnd } from 'react-rnd'
import { motion } from "framer-motion"
import "./window.scss"

const MacWindow = ({
    children,
    width = "700px",
    height = "500px",
    windowName,
    setWindowsState,
    title = "samaudeen - zsh"
}) => {

    return (

        <Rnd
            default={{
                width: width,
                height: height,
                x: 250,
                y: 120
            }}

            minWidth={400}
            minHeight={300}

            dragHandleClassName="nav"

            bounds="window"
        >

            <motion.div

                className="window"

                initial={{
                    opacity: 0,
                    scale: 0.8,
                    y: 80
                }}

                animate={{
                    opacity: 1,
                    scale: 1,
                    y: 0
                }}

                exit={{
                    opacity: 0,
                    scale: 0.8
                }}

                transition={{
                    duration: 0.3
                }}
            >

                <div className="nav">

                    <div className="dots">

                        <div
                            onClick={() =>
                                setWindowsState(state => ({
                                    ...state,
                                    [windowName]: false
                                }))
                            }
                            className="dot red"
                        ></div>

                        <div className="dot yellow"></div>

                        <div className="dot green"></div>

                    </div>

                    <div className="title">
                        <p>{title}</p>
                    </div>

                </div>

                <div className="main-content">
                    {children}
                </div>

            </motion.div>

        </Rnd>
    )
}

export default MacWindow