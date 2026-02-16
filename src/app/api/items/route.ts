import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { auth } from "@/auth"

// POST - Crear nuevo item
export async function POST(request: Request) {
    try {
        const session = await auth()
        if (!session) {
            return NextResponse.json({ error: "No autorizado" }, { status: 401 })
        }

        const body = await request.json()
        const { name, description, price, categoryId, imageUrl, available } = body

        // Obtener el orden más alto en la categoría
        const maxOrder = await prisma.menuItem.findFirst({
            where: { categoryId },
            orderBy: { order: "desc" }
        })

        const item = await prisma.menuItem.create({
            data: {
                name,
                description,
                price: parseFloat(price),
                categoryId,
                imageUrl,
                available: available ?? true,
                order: (maxOrder?.order ?? -1) + 1
            }
        })

        return NextResponse.json(item)
    } catch (error) {
        console.error("Error al crear item:", error)
        return NextResponse.json(
            { error: "Error al crear item" },
            { status: 500 }
        )
    }
}
