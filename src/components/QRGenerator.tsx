"use client"

import { QRCodeSVG } from "qrcode.react"
import { useState, useEffect } from "react"
import styles from "./QRGenerator.module.css"

export default function QRGenerator() {
    const [menuUrl, setMenuUrl] = useState("")

    useEffect(() => {
        // En producción, esto sería la URL real del sitio
        const baseUrl = typeof window !== "undefined" ? window.location.origin : ""
        setMenuUrl(`${baseUrl}/m/alegria-de-vivir`)
    }, [])

    const downloadQR = () => {
        const svg = document.getElementById("qr-code")
        if (!svg) return

        const svgData = new XMLSerializer().serializeToString(svg)
        const canvas = document.createElement("canvas")
        const ctx = canvas.getContext("2d")
        const img = new Image()

        img.onload = () => {
            canvas.width = img.width
            canvas.height = img.height
            ctx?.drawImage(img, 0, 0)
            const pngFile = canvas.toDataURL("image/png")

            const downloadLink = document.createElement("a")
            downloadLink.download = "menu-qr-alegria-de-vivir.png"
            downloadLink.href = pngFile
            downloadLink.click()
        }

        img.src = "data:image/svg+xml;base64," + btoa(svgData)
    }

    if (!menuUrl) return null

    return (
        <div className={styles.container}>
            <div className={styles.qrWrapper}>
                <QRCodeSVG
                    id="qr-code"
                    value={menuUrl}
                    size={256}
                    level="H"
                    includeMargin={true}
                />
            </div>

            <div className={styles.info}>
                <p className={styles.url}>{menuUrl}</p>
                <button onClick={downloadQR} className={styles.downloadButton}>
                    Descargar QR
                </button>
            </div>
        </div>
    )
}
