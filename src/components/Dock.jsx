import React from 'react'
import "./dock.scss"

const Dock = ({ windowsState, setWindowsState }) => {
    return (
        <footer className='dock' >
            <div
                onClick={() => { setWindowsState(state => ({ ...state, github: true })) }}
                className="icon github"><img src="/doc-icons/github.svg" alt="" /></div>
            <div
                onClick={() => { setWindowsState(state => ({ ...state, note: true })) }}
                className="icon note"><img src="/doc-icons/note.svg" alt="" /></div>
            <div
                onClick={() => { setWindowsState(state => ({ ...state, resume: true })) }}
                className="icon pdf"><img src="/doc-icons/pdf.svg" alt="" /></div>
            <div
                onClick={() => { window.open("https://calendar.google.com/", "_blank") }}

                className="icon calender"><img src="/doc-icons/calender.svg" alt="" /></div>
            <div
                onClick={() => { setWindowsState(state => ({ ...state, spotify: true })) }}
                className="icon spotify"><img src="/doc-icons/spotify.svg" alt="" /></div>
            <a href="mailto:zxnikhilkumar2005@gmail.com" className="icon mail" style={{ display: 'flex' }}>
                <img src="/doc-icons/mail.svg" alt="" /></a>
            <div
                onClick={() => { window.open("https://www.linkedin.com/in/nikhil-kumar-6796263a3/", "_blank") }}

                className="icon link"><img src="/doc-icons/link.svg" alt="" /></div>
            <div
                onClick={() => { setWindowsState(state => ({ ...state, cli: true })) }}
                className="icon cli"><img src="/doc-icons/cli.svg" alt="" /></div>
        </footer>
    )
}

export default Dock