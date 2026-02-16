import { PrismaClient } from "@prisma/client"
import bcrypt from "bcryptjs"

const prisma = new PrismaClient()

async function main() {
    console.log("🌱 Iniciando seed de la base de datos...")

    // Crear usuario admin
    const hashedPassword = await bcrypt.hash("admin123", 10)
    const user = await prisma.user.upsert({
        where: { email: "admin@alegria.com" },
        update: {},
        create: {
            email: "admin@alegria.com",
            password: hashedPassword,
            name: "Administrador"
        }
    })
    console.log("✅ Usuario admin creado:", user.email)

    // Crear configuración del menú
    const config = await prisma.menuConfig.upsert({
        where: { slug: "alegria-de-vivir" },
        update: {},
        create: {
            slug: "alegria-de-vivir",
            name: "Centro de Jubilados Alegría de Vivir",
            description: "Bienvenidos a nuestro menú digital",
            backgroundColor: "#FAFAF8",
            textColor: "#2D2D2D",
            accentColor: "#7A9B76"
        }
    })
    console.log("✅ Configuración del menú creada")

    // Crear categorías de ejemplo
    const entradas = await prisma.category.create({
        data: {
            name: "Entradas",
            description: "Para empezar",
            order: 0,
            menuConfigId: config.id
        }
    })

    const principales = await prisma.category.create({
        data: {
            name: "Platos Principales",
            description: "Nuestros platos estrella",
            order: 1,
            menuConfigId: config.id
        }
    })

    const postres = await prisma.category.create({
        data: {
            name: "Postres",
            description: "Para terminar con dulzura",
            order: 2,
            menuConfigId: config.id
        }
    })

    const bebidas = await prisma.category.create({
        data: {
            name: "Bebidas",
            description: "Refrescate",
            order: 3,
            menuConfigId: config.id
        }
    })

    console.log("✅ Categorías creadas")

    // Crear items de ejemplo
    await prisma.menuItem.createMany({
        data: [
            // Entradas
            {
                name: "Empanadas de Carne",
                description: "Caseras, recién horneadas",
                price: 800,
                categoryId: entradas.id,
                order: 0
            },
            {
                name: "Picada para Compartir",
                description: "Fiambres, quesos y aceitunas",
                price: 2500,
                categoryId: entradas.id,
                order: 1
            },
            // Principales
            {
                name: "Milanesa con Papas Fritas",
                description: "Clásica milanesa de carne con guarnición",
                price: 3500,
                categoryId: principales.id,
                order: 0
            },
            {
                name: "Pollo al Horno",
                description: "Con ensalada mixta",
                price: 3200,
                categoryId: principales.id,
                order: 1
            },
            {
                name: "Pastas Caseras",
                description: "Ravioles o sorrentinos con salsa a elección",
                price: 2800,
                categoryId: principales.id,
                order: 2
            },
            // Postres
            {
                name: "Flan Casero",
                description: "Con dulce de leche y crema",
                price: 1200,
                categoryId: postres.id,
                order: 0
            },
            {
                name: "Helado",
                description: "2 bochas a elección",
                price: 1000,
                categoryId: postres.id,
                order: 1
            },
            // Bebidas
            {
                name: "Gaseosa",
                description: "Línea Coca-Cola 500ml",
                price: 800,
                categoryId: bebidas.id,
                order: 0
            },
            {
                name: "Agua Mineral",
                description: "Con o sin gas 500ml",
                price: 600,
                categoryId: bebidas.id,
                order: 1
            },
            {
                name: "Café",
                description: "Expreso o cortado",
                price: 500,
                categoryId: bebidas.id,
                order: 2
            }
        ]
    })

    console.log("✅ Items del menú creados")
    console.log("\n🎉 Seed completado exitosamente!")
    console.log("\n📝 Credenciales de acceso:")
    console.log("   Email: admin@alegria.com")
    console.log("   Contraseña: admin123")
}

main()
    .catch((e) => {
        console.error("❌ Error en el seed:", e)
        process.exit(1)
    })
    .finally(async () => {
        await prisma.$disconnect()
    })
