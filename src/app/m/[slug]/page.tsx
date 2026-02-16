import { prisma } from "@/lib/prisma"
import { notFound } from "next/navigation"
import styles from "./menu-public.module.css"

type Props = {
    params: { slug: string }
}

export default async function PublicMenuPage({ params }: Props) {
    const config = await prisma.menuConfig.findUnique({
        where: { slug: params.slug },
        include: {
            categories: {
                include: {
                    items: {
                        where: { available: true },
                        orderBy: { order: "asc" }
                    }
                },
                orderBy: { order: "asc" }
            }
        }
    })

    if (!config) {
        notFound()
    }

    return (
        <div
            className={styles.container}
            style={{
                backgroundColor: config.backgroundColor,
                color: config.textColor
            }}
        >
            <header className={styles.header}>
                {config.logoUrl && (
                    <img src={config.logoUrl} alt={config.name} className={styles.logo} />
                )}
                <h1 className={styles.title}>{config.name}</h1>
                {config.description && (
                    <p className={styles.description}>{config.description}</p>
                )}
            </header>

            <main className={styles.main}>
                {config.categories.map((category) => (
                    <section key={category.id} className={styles.category}>
                        <h2
                            className={styles.categoryTitle}
                            style={{ color: config.accentColor }}
                        >
                            {category.name}
                        </h2>
                        {category.description && (
                            <p className={styles.categoryDesc}>{category.description}</p>
                        )}

                        <div className={styles.items}>
                            {category.items.map((item) => (
                                <div key={item.id} className={styles.item}>
                                    <div className={styles.itemContent}>
                                        <h3 className={styles.itemName}>{item.name}</h3>
                                        {item.description && (
                                            <p className={styles.itemDesc}>{item.description}</p>
                                        )}
                                    </div>
                                    <div
                                        className={styles.itemPrice}
                                        style={{ color: config.accentColor }}
                                    >
                                        ${item.price.toFixed(2)}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>
                ))}

                {config.categories.length === 0 && (
                    <div className={styles.empty}>
                        <p>El menú está siendo actualizado. Volvé pronto.</p>
                    </div>
                )}
            </main>

            <footer className={styles.footer}>
                <p>Centro de Jubilados Alegría de Vivir</p>
            </footer>
        </div>
    )
}
