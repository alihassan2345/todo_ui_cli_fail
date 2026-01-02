import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import prisma from "@/lib/db";
import { errorResponse, successResponse } from "@/lib/utils";

export async function PATCH(
  req: Request,
  { params }: { params: { id: string } }
) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) return errorResponse("Unauthorized", 401);

  try {
    const { title, description, isCompleted } = await req.json();

    // Verify ownership
    const existingTodo = await prisma.todo.findUnique({
      where: { id: params.id },
    });

    if (!existingTodo) return errorResponse("Todo not found", 404);
    if (existingTodo.userId !== session.user.id) {
      return errorResponse("Forbidden", 403);
    }

    const updatedTodo = await prisma.todo.update({
      where: {
        id: params.id,
        userId: session.user.id // Critical: Double-check ownership in the WHERE clause
      },
      data: {
        title: title !== undefined ? title : undefined,
        description: description !== undefined ? description : undefined,
        isCompleted: isCompleted !== undefined ? isCompleted : undefined,
      },
    });

    return successResponse(updatedTodo);
  } catch (error) {
    return errorResponse("Failed to update todo", 500);
  }
}

export async function DELETE(
  req: Request,
  { params }: { params: { id: string } }
) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) return errorResponse("Unauthorized", 401);

  try {
    // Verify ownership
    const existingTodo = await prisma.todo.findUnique({
      where: { id: params.id },
    });

    if (!existingTodo) return errorResponse("Todo not found", 404);
    if (existingTodo.userId !== session.user.id) {
      return errorResponse("Forbidden", 403);
    }

    await prisma.todo.delete({
      where: { id: params.id },
    });

    return new Response(null, { status: 204 });
  } catch (error) {
    return errorResponse("Failed to delete todo", 500);
  }
}
