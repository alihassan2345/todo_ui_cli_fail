import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import prisma from "@/lib/db";
import { errorResponse, successResponse } from "@/lib/utils";

export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) return errorResponse("Unauthorized", 401);

  try {
    const todos = await prisma.todo.findMany({
      where: { userId: session.user.id },
      orderBy: { createdAt: "desc" },
    });
    return successResponse(todos);
  } catch (error) {
    return errorResponse("Failed to fetch todos", 500);
  }
}

export async function POST(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) return errorResponse("Unauthorized", 401);

  try {
    const { title, description } = await req.json();
    if (!title) return errorResponse("Title is required", 400);

    const todo = await prisma.todo.create({
      data: {
        title,
        description,
        userId: session.user.id,
      },
    });
    return successResponse(todo, 201);
  } catch (error) {
    return errorResponse("Failed to create todo", 500);
  }
}
