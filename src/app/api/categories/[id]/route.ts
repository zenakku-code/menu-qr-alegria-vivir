import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { auth } from "@/auth"

// PUT - Actualizar categoría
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
        const { name, description } = body

        const category = await prisma.category.update({
            where: { id: params.id },
            data: { name, description },
            include: { items: true }
        })

        return NextResponse.json(category)
    } catch (error) {
        console.error("Error al actualizar categoría:", error)
        return NextResponse.json(
            { error: "Error al actualizar categoría" },
            { status: 500 }
        )
    }
}

// DELETE - Eliminar categoría
export async function DELETE(
    request: Request,
    { params }: { params: { id: string } }
) {
    try {
        const session = await auth()
        if (!session) {
            return NextResponse.json({ error: "No autorizado" }, { status: 401 })
        }

        await prisma.category.delete({
            where: { id: params.id }
        })

        return NextResponse.json({ success: true })
    } catch (error) {
        console.error("Error al eliminar categoría:", error)
        return NextResponse.json(
            { error: "Error al eliminar categoría" },
            { status: 500 }
        )
    }
}
