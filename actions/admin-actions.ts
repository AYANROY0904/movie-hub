"use server"

import { auth } from "@/lib/auth"
import { db } from "@/lib/db"
import { asset, category, user } from "@/lib/db/schema"
import { log } from "console"
import { eq, sql } from "drizzle-orm"
import { revalidatePath } from "next/cache"
import { headers } from "next/headers"
import { z } from "zod"

const categorySchema = z.object({
    name: z.string().min(2).max(50),
})

export type categoryFormValues = z.infer<typeof categorySchema>

export async function createCategory(formData: FormData) {
    const session = await auth.api.getSession({
        headers: await headers()
    })

    if (!session?.user || session.user.role !== "admin") {
        throw new Error("Unauthorized")
    }
    try {
        const name = formData.get("name") as string
        const validateFields = categorySchema.parse({ name })
        const existingCategory = await db.select().from(category).where(eq(category.name, validateFields.name)).limit(1)
        if (existingCategory.length > 0) {
            throw new Error("Category already exists")
        } else {
            await db.insert(category).values({
                name: validateFields.name,
            })
        }
        revalidatePath("/admin/settings")
        return {
            success: true,
            message: "Category created successfully"
        }
    } catch (error) {
        console.log(error);

    }
}

export async function getAllCatagories() {
    try {
        return await db.select().from(category).orderBy(category.name)
        revalidatePath("/admin/settings")
    } catch (error) {
        console.log(error);
        return []

    }
}


export async function deleteCategory(categoryId: number) {
    const session = await auth.api.getSession({
        headers: await headers(),
    });

    if (!session?.user || session.user.role !== "admin") {
        throw new Error("Unauthorized");
    }

    try {
        await db.delete(category).where(eq(category.id, categoryId));

        revalidatePath("/admin/settings");

        return {
            success: true,
            message: "Category deleted successfully",
        };
    } catch (error) {
        console.error(error);
        return {
            success: false,
            message: "Failed to delete category",
        };
    }
}

export async function getAllUsersCount() {
    try {
        const result = await db.select({ count: sql<number>`count(*)` }).from(user)
        return result[0]?.count || 0
    } catch (error) {
        log(error);
    }
}


export async function getAllAssets() {
    try {
        const result = await db.select({ count: sql<number>`count(*)` }).from(asset)
        return result[0]?.count || 0
    } catch (error) {
        log(error);
    }
}


export async function getApprovedAssets(assetId: string) {
    const session = await auth.api.getSession({
        headers: await headers(),
    });

    if (!session?.user || session.user.role !== "admin") {
        throw new Error("Unauthorized");
    }
    try {
        await db.update(asset).set({ isApproved: "approved", updatedAt: new Date() }).where(eq(asset.id, assetId));
        revalidatePath("/admin/asset-approval")

        return { succes: true }
    } catch (error) {
        console.log(error);
        return {
            succes: false
        }

    }
}


export async function getRejectedAssets(assetId: string) {
    const session = await auth.api.getSession({
        headers: await headers(),
    });

    if (!session?.user || session.user.role !== "admin") {
        throw new Error("Unauthorized");
    }
    try {
        await db.update(asset).set({ isApproved: "rejected", updatedAt: new Date() }).where(eq(asset.id, assetId));
        revalidatePath("/admin/asset-approval")

        return { succes: true }
    } catch (error) {
        console.log(error);
        return {
            succes: false
        }
    }

}

export async function getPendingAssets() {
    const session = await auth.api.getSession({
        headers: await headers(),
    });
    if (!session?.user || session.user.role !== "admin") {
        throw new Error("Unauthorized");
    }
    try {
        const pendingAssets = await db
            .select({
                asset: asset,
                userName: user.name,
            }).from(asset)
            .leftJoin(user, eq(asset.userId, user.id))
            .where(eq(asset.isApproved, "pending"))
        return pendingAssets
    } catch (error) {
        return [];
    }
}