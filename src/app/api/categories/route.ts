import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { auth } from "@/auth"

// GET - Obtener todas las categorías
export async function GET() {
    try {
        const session = await auth()
        if (!session) {
            return NextResponse.json({ error: "No autorizado" }, { status: 401 })
        }

        const config = await prisma.menuConfig.findFirst()
        if (!config) {
            return NextResponse.json([])
        }

        const categories = await prisma.category.findMany({
            where: { menuConfigId: config.id },
            include: {
                items: {
                    orderBy: { order: "asc" }
                }
            },
            orderBy: { order: "asc" }
        })

        return NextResponse.json(categories)
    } catch (error) {
        console.error("Error al obtener categorías:", error)
        return NextResponse.json(
            { error: "Error al obtener categorías" },
            { status: 500 }
        )
    }
}

// POST - Crear nueva categoría
export async function POST(request: Request) {
    try {
        const session = await auth()
        if (!session) {
            return NextResponse.json({ error: "No autorizado" }, { status: 401 })
        }

        const body = await request.json()
        const { name, description } = body

        let config = await prisma.menuConfig.findFirst()

        // Crear configuración si no existe
        if (!config) {
            config = await prisma.menuConfig.create({
                data: {
                    slug: "alegria-de-vivir",
                    name: "Centro de Jubilados Alegría de Vivir"
                }
            })
        }

        // Obtener el orden más alto
        const maxOrder = await prisma.category.findFirst({
            where: { menuConfigId: config.id },
            orderBy: { order: "desc" }
        })

        const category = await prisma.category.create({
            data: {
                name,
                description,
                order: (maxOrder?.order ?? -1) + 1,
                menuConfigId: config.id
            },
            include: {
                items: true
            }
        })

        return NextResponse.json(category)
    } catch (error) {
        console.error("Error al crear categoría:", error)
        return NextResponse.json(
            { error: "Error al crear categoría" },
            { status: 500 }
        )
    }
}
