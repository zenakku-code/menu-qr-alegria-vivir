"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import styles from "./menu.module.css"

type MenuItem = {
    id: string
    name: string
    description: string | null
    price: number
    available: boolean
}

type Category = {
    id: string
    name: string
    description: string | null
    items: MenuItem[]
}

export default function MenuPage() {
    const router = useRouter()
    const [categories, setCategories] = useState<Category[]>([])
    const [loading, setLoading] = useState(true)
    const [showCategoryForm, setShowCategoryForm] = useState(false)
    const [showItemForm, setShowItemForm] = useState<string | null>(null)
    const [categoryName, setCategoryName] = useState("")
    const [categoryDesc, setCategoryDesc] = useState("")
    const [itemData, setItemData] = useState({
        name: "",
        description: "",
        price: "",
        categoryId: ""
    })

    useEffect(() => {
        loadCategories()
    }, [])

    const loadCategories = async () => {
        try {
            const res = await fetch("/api/categories")
            if (res.ok) {
                const data = await res.json()
                setCategories(data)
            }
        } catch (error) {
            console.error("Error al cargar categorías:", error)
        } finally {
            setLoading(false)
        }
    }

    const handleCreateCategory = async (e: React.FormEvent) => {
        e.preventDefault()
        try {
            const res = await fetch("/api/categories", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ name: categoryName, description: categoryDesc })
            })

            if (res.ok) {
                setCategoryName("")
                setCategoryDesc("")
                setShowCategoryForm(false)
                loadCategories()
            }
        } catch (error) {
            console.error("Error al crear categoría:", error)
        }
    }

    const handleDeleteCategory = async (id: string) => {
        if (!confirm("¿Estás seguro de eliminar esta categoría y todos sus items?")) {
            return
        }

        try {
            const res = await fetch(`/api/categories/${id}`, { method: "DELETE" })
            if (res.ok) {
                loadCategories()
            }
        } catch (error) {
            console.error("Error al eliminar categoría:", error)
        }
    }

    const handleCreateItem = async (e: React.FormEvent) => {
        e.preventDefault()
        try {
            const res = await fetch("/api/items", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(itemData)
            })

            if (res.ok) {
                setItemData({ name: "", description: "", price: "", categoryId: "" })
                setShowItemForm(null)
                loadCategories()
            }
        } catch (error) {
            console.error("Error al crear item:", error)
        }
    }

    const handleDeleteItem = async (id: string) => {
        if (!confirm("¿Estás seguro de eliminar este item?")) {
            return
        }

        try {
            const res = await fetch(`/api/items/${id}`, { method: "DELETE" })
            if (res.ok) {
                loadCategories()
            }
        } catch (error) {
            console.error("Error al eliminar item:", error)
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
                    <h1 className={styles.title}>Gestionar Menú</h1>
                </div>
            </header>

            <main className={styles.main}>
                <div className={styles.section}>
                    <div className={styles.sectionHeader}>
                        <h2 className={styles.sectionTitle}>Categorías</h2>
                        <button
                            onClick={() => setShowCategoryForm(!showCategoryForm)}
                            className={styles.addButton}
                        >
                            {showCategoryForm ? "Cancelar" : "+ Nueva Categoría"}
                        </button>
                    </div>

                    {showCategoryForm && (
                        <form onSubmit={handleCreateCategory} className={styles.form}>
                            <input
                                type="text"
                                placeholder="Nombre de la categoría"
                                value={categoryName}
                                onChange={(e) => setCategoryName(e.target.value)}
                                className={styles.input}
                                required
                            />
                            <input
                                type="text"
                                placeholder="Descripción (opcional)"
                                value={categoryDesc}
                                onChange={(e) => setCategoryDesc(e.target.value)}
                                className={styles.input}
                            />
                            <button type="submit" className={styles.submitButton}>
                                Crear Categoría
                            </button>
                        </form>
                    )}

                    {categories.length === 0 ? (
                        <p className={styles.emptyState}>
                            No hay categorías. Creá la primera para empezar.
                        </p>
                    ) : (
                        <div className={styles.categories}>
                            {categories.map((category) => (
                                <div key={category.id} className={styles.category}>
                                    <div className={styles.categoryHeader}>
                                        <div>
                                            <h3 className={styles.categoryName}>{category.name}</h3>
                                            {category.description && (
                                                <p className={styles.categoryDesc}>{category.description}</p>
                                            )}
                                        </div>
                                        <button
                                            onClick={() => handleDeleteCategory(category.id)}
                                            className={styles.deleteButton}
                                        >
                                            Eliminar
                                        </button>
                                    </div>

                                    <div className={styles.items}>
                                        <div className={styles.itemsHeader}>
                                            <h4 className={styles.itemsTitle}>Items</h4>
                                            <button
                                                onClick={() => {
                                                    setShowItemForm(category.id)
                                                    setItemData({ ...itemData, categoryId: category.id })
                                                }}
                                                className={styles.addItemButton}
                                            >
                                                + Agregar Item
                                            </button>
                                        </div>

                                        {showItemForm === category.id && (
                                            <form onSubmit={handleCreateItem} className={styles.itemForm}>
                                                <input
                                                    type="text"
                                                    placeholder="Nombre del plato"
                                                    value={itemData.name}
                                                    onChange={(e) =>
                                                        setItemData({ ...itemData, name: e.target.value })
                                                    }
                                                    className={styles.input}
                                                    required
                                                />
                                                <input
                                                    type="text"
                                                    placeholder="Descripción (opcional)"
                                                    value={itemData.description}
                                                    onChange={(e) =>
                                                        setItemData({ ...itemData, description: e.target.value })
                                                    }
                                                    className={styles.input}
                                                />
                                                <input
                                                    type="number"
                                                    step="0.01"
                                                    placeholder="Precio"
                                                    value={itemData.price}
                                                    onChange={(e) =>
                                                        setItemData({ ...itemData, price: e.target.value })
                                                    }
                                                    className={styles.input}
                                                    required
                                                />
                                                <div className={styles.formButtons}>
                                                    <button type="submit" className={styles.submitButton}>
                                                        Crear Item
                                                    </button>
                                                    <button
                                                        type="button"
                                                        onClick={() => setShowItemForm(null)}
                                                        className={styles.cancelButton}
                                                    >
                                                        Cancelar
                                                    </button>
                                                </div>
                                            </form>
                                        )}

                                        {category.items.length === 0 ? (
                                            <p className={styles.emptyItems}>No hay items en esta categoría</p>
                                        ) : (
                                            <div className={styles.itemsList}>
                                                {category.items.map((item) => (
                                                    <div key={item.id} className={styles.item}>
                                                        <div className={styles.itemInfo}>
                                                            <h5 className={styles.itemName}>{item.name}</h5>
                                                            {item.description && (
                                                                <p className={styles.itemDesc}>{item.description}</p>
                                                            )}
                                                            <p className={styles.itemPrice}>${item.price.toFixed(2)}</p>
                                                        </div>
                                                        <button
                                                            onClick={() => handleDeleteItem(item.id)}
                                                            className={styles.deleteItemButton}
                                                        >
                                                            Eliminar
                                                        </button>
                                                    </div>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </main>
        </div>
    )
}
