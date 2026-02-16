import { auth, signOut } from "@/auth"
import { redirect } from "next/navigation"
import Link from "next/link"
import styles from "./dashboard.module.css"
import QRGenerator from "@/components/QRGenerator"

export default async function DashboardPage() {
    const session = await auth()

    if (!session) {
        redirect("/login")
    }

    return (
        <div className={styles.container}>
            <header className={styles.header}>
                <div className={styles.headerContent}>
                    <h1 className={styles.title}>Panel de Administración</h1>
                    <form
                        action={async () => {
                            "use server"
                            await signOut({ redirectTo: "/login" })
                        }}
                    >
                        <button type="submit" className={styles.logoutButton}>
                            Cerrar Sesión
                        </button>
                    </form>
                </div>
            </header>

            <main className={styles.main}>
                <div className={styles.welcome}>
                    <h2 className={styles.welcomeTitle}>¡Hola, {session.user?.name}!</h2>
                    <p className={styles.welcomeText}>
                        Bienvenido al panel de administración del menú digital
                    </p>
                </div>

                <div className={styles.grid}>
                    <Link href="/menu" className={styles.card}>
                        <div className={styles.cardIcon}>📋</div>
                        <h3 className={styles.cardTitle}>Gestionar Menú</h3>
                        <p className={styles.cardDescription}>
                            Crear, editar y eliminar categorías e items del menú
                        </p>
                    </Link>

                    <Link href="/configuracion" className={styles.card}>
                        <div className={styles.cardIcon}>⚙️</div>
                        <h3 className={styles.cardTitle}>Configuración</h3>
                        <p className={styles.cardDescription}>
                            Personalizar colores, textos y apariencia del menú
                        </p>
                    </Link>
                </div>

                <div className={styles.qrSection}>
                    <h2 className={styles.sectionTitle}>Código QR del Menú</h2>
                    <p className={styles.sectionDescription}>
                        Descargá este código QR para que tus clientes puedan ver el menú
                    </p>
                    <QRGenerator />
                </div>
            </main>
        </div>
    )
}
