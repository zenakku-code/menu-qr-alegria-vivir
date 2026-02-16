import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { auth } from "@/auth"

// GET - Obtener configuración del menú
export async function GET() {
    try {
        const session = await auth()
        if (!session) {
            return NextResponse.json({ error: "No autorizado" }, { status: 401 })
        }

        const config = await prisma.menuConfig.findFirst({
            include: {
                categories: {
                    include: {
                        items: {
                            orderBy: { order: "asc" }
                        }
                    },
                    orderBy: { order: "asc" }
                }
            }
        })

        return NextResponse.json(config)
    } catch (error) {
        console.error("Error al obtener configuración:", error)
        return NextResponse.json(
            { error: "Error al obtener configuración" },
            { status: 500 }
        )
    }
}

// PUT - Actualizar configuración del menú
export async function PUT(request: Request) {
    try {
        const session = await auth()
        if (!session) {
            return NextResponse.json({ error: "No autorizado" }, { status: 401 })
        }

        const body = await request.json()
        const { name, description, backgroundColor, textColor, accentColor, logoUrl } = body

        const config = await prisma.menuConfig.findFirst()

        if (!config) {
            // Crear configuración si no existe
            const newConfig = await prisma.menuConfig.create({
                data: {
                    slug: "alegria-de-vivir",
                    name: name || "Centro de Jubilados Alegría de Vivir",
                    description,
                    backgroundColor,
                    textColor,
                    accentColor,
                    logoUrl
                }
            })
            return NextResponse.json(newConfig)
        }

        // Actualizar configuración existente
        const updatedConfig = await prisma.menuConfig.update({
            where: { id: config.id },
            data: {
                name,
                description,
                backgroundColor,
                textColor,
                accentColor,
                logoUrl
            }
        })

        return NextResponse.json(updatedConfig)
    } catch (error) {
        console.error("Error al actualizar configuración:", error)
        return NextResponse.json(
            { error: "Error al actualizar configuración" },
            { status: 500 }
        )
    }
}
