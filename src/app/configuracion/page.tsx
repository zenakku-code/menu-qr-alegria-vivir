"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import styles from "./configuracion.module.css"

type MenuConfig = {
    id: string
    name: string
    description: string | null
    backgroundColor: string
    textColor: string
    accentColor: string
    logoUrl: string | null
}

export default function ConfiguracionPage() {
    const [config, setConfig] = useState<MenuConfig | null>(null)
    const [loading, setLoading] = useState(true)
    const [saving, setSaving] = useState(false)
    const [formData, setFormData] = useState({
        name: "",
        description: "",
        backgroundColor: "#FAFAF8",
        textColor: "#2D2D2D",
        accentColor: "#7A9B76"
    })

    useEffect(() => {
        loadConfig()
    }, [])

    const loadConfig = async () => {
        try {
            const res = await fetch("/api/config")
            if (res.ok) {
                const data = await res.json()
                if (data) {
                    setConfig(data)
                    setFormData({
                        name: data.name,
                        description: data.description || "",
                        backgroundColor: data.backgroundColor,
                        textColor: data.textColor,
                        accentColor: data.accentColor
                    })
                }
            }
        } catch (error) {
            console.error("Error al cargar configuración:", error)
        } finally {
            setLoading(false)
        }
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setSaving(true)

        try {
            const res = await fetch("/api/config", {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData)
            })

            if (res.ok) {
                const data = await res.json()
                setConfig(data)
                alert("Configuración guardada exitosamente")
            }
        } catch (error) {
            console.error("Error al guardar configuración:", error)
            alert("Error al guardar la configuración")
        } finally {
            setSaving(false)
        }
    }

    if (loading) {
        return <div className={styles.loading}>Cargando...</div>
    }

    return (
        <div className={styles.container}>
            <header className={styles.header}>
                <div className={styles.headerContent}>
                    <Link href="/dashboard" className={styles.backButton}>
                        ← Volver
                    </Link>
                    <h1 className={styles.title}>Configuración del Menú</h1>
                </div>
            </header>

            <main className={styles.main}>
                <div className={styles.content}>
                    <div className={styles.formSection}>
                        <h2 className={styles.sectionTitle}>Personalización</h2>
                        <form onSubmit={handleSubmit} className={styles.form}>
                            <div className={styles.field}>
                                <label htmlFor="name" className={styles.label}>
                                    Nombre del Establecimiento
                                </label>
                                <input
                                    id="name"
                                    type="text"
                                    value={formData.name}
                                    onChange={(e) =>
                                        setFormData({ ...formData, name: e.target.value })
                                    }
                                    className={styles.input}
                                    required
                                />
                            </div>

                            <div className={styles.field}>
                                <label htmlFor="description" className={styles.label}>
                                    Texto de Bienvenida
                                </label>
                                <textarea
                                    id="description"
                                    value={formData.description}
                                    onChange={(e) =>
                                        setFormData({ ...formData, description: e.target.value })
                                    }
                                    className={styles.textarea}
                                    rows={3}
                                />
                            </div>

                            <div className={styles.colorFields}>
                                <div className={styles.field}>
                                    <label htmlFor="backgroundColor" className={styles.label}>
                                        Color de Fondo
                                    </label>
                                    <div className={styles.colorInput}>
                                        <input
                                            id="backgroundColor"
                                            type="color"
                                            value={formData.backgroundColor}
                                            onChange={(e) =>
                                                setFormData({
                                                    ...formData,
                                                    backgroundColor: e.target.value
                                                })
                                            }
                                            className={styles.colorPicker}
                                        />
                                        <input
                                            type="text"
                                            value={formData.backgroundColor}
                                            onChange={(e) =>
                                                setFormData({
                                                    ...formData,
                                                    backgroundColor: e.target.value
                                                })
                                            }
                                            className={styles.colorText}
                                        />
                                    </div>
                                </div>

                                <div className={styles.field}>
                                    <label htmlFor="textColor" className={styles.label}>
                                        Color de Texto
                                    </label>
                                    <div className={styles.colorInput}>
                                        <input
                                            id="textColor"
                                            type="color"
                                            value={formData.textColor}
                                            onChange={(e) =>
                                                setFormData({ ...formData, textColor: e.target.value })
                                            }
                                            className={styles.colorPicker}
                                        />
                                        <input
                                            type="text"
                                            value={formData.textColor}
                                            onChange={(e) =>
                                                setFormData({ ...formData, textColor: e.target.value })
                                            }
                                            className={styles.colorText}
                                        />
                                    </div>
                                </div>

                                <div className={styles.field}>
                                    <label htmlFor="accentColor" className={styles.label}>
                                        Color de Acento
                                    </label>
                                    <div className={styles.colorInput}>
                                        <input
                                            id="accentColor"
                                            type="color"
                                            value={formData.accentColor}
                                            onChange={(e) =>
                                                setFormData({ ...formData, accentColor: e.target.value })
                                            }
                                            className={styles.colorPicker}
                                        />
                                        <input
                                            type="text"
                                            value={formData.accentColor}
                                            onChange={(e) =>
                                                setFormData({ ...formData, accentColor: e.target.value })
                                            }
                                            className={styles.colorText}
                                        />
                                    </div>
                                </div>
                            </div>

                            <button type="submit" className={styles.submitButton} disabled={saving}>
                                {saving ? "Guardando..." : "Guardar Cambios"}
                            </button>
                        </form>
                    </div>

                    <div className={styles.previewSection}>
                        <h2 className={styles.sectionTitle}>Vista Previa</h2>
                        <div
                            className={styles.preview}
                            style={{
                                backgroundColor: formData.backgroundColor,
                                color: formData.textColor
                            }}
                        >
                            <h3 className={styles.previewTitle}>{formData.name}</h3>
                            {formData.description && (
                                <p className={styles.previewDesc}>{formData.description}</p>
                            )}
                            <div className={styles.previewCategory}>
                                <h4
                                    className={styles.previewCategoryTitle}
                                    style={{ color: formData.accentColor }}
                                >
                                    Ejemplo de Categoría
                                </h4>
                                <div className={styles.previewItem}>
                                    <div>
                                        <div className={styles.previewItemName}>Plato de Ejemplo</div>
                                        <div className={styles.previewItemDesc}>
                                            Descripción del plato
                                        </div>
                                    </div>
                                    <div
                                        className={styles.previewItemPrice}
                                        style={{ color: formData.accentColor }}
                                    >
                                        $1500.00
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    )
}
