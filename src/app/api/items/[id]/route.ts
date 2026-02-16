import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { auth } from "@/auth"

// PUT - Actualizar item
export async function PUT(
    request: Request,
    { params }: { params: { id: string } }
) {
    try {
        const session = await auth()
        if (!session) {
            return NextResponse.json({ error: "No autorizado" }, { status: 401 })
        }

        const body = await request.json()
        const { name, description, price, imageUrl, available } = body

        const item = await prisma.menuItem.update({
            where: { id: params.id },
            data: {
                name,
                description,
                price: parseFloat(price),
                imageUrl,
                available
            }
        })

        return NextResponse.json(item)
    } catch (error) {
        console.error("Error al actualizar item:", error)
        return NextResponse.json(
            { error: "Error al actualizar item" },
            { status: 500 }
        )
    }
}

// DELETE - Eliminar item
export async function DELETE(
    request: Request,
    { params }: { params: { id: string } }
) {
    try {
        const session = await auth()
        if (!session) {
            return NextResponse.json({ error: "No autorizado" }, { status: 401 })
        }

        await prisma.menuItem.delete({
            where: { id: params.id }
        })

        return NextResponse.json({ success: true })
    } catch (error) {
        console.error("Error al eliminar item:", error)
        return NextResponse.json(
            { error: "Error al eliminar item" },
            { status: 500 }
        )
    }
}
