"use server"

import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import { asset, category } from "@/lib/db/schema";
import { eq, desc } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { headers } from "next/headers";
import { z } from "zod";

const AssetSchema = z.object({
    title: z.string(),
    description: z.string().optional(),
    categoryId: z.number().positive('please select a category'),
    fileUrl: z.string().url('invalid file url'),
    thumbnailUrl: z.string().url('invalid file url').optional()
})

export async function getCatagories() {
    try {
        return db.select().from(category)

    } catch (error) {
        console.log(error);
        return []

    }
}

export async function uploadAsset(formData: FormData) {
    const session = await auth.api.getSession({
        headers: await headers()
    })

    if (!session?.user) {
        throw new Error("Unauthorized")
    }
    try {
        const validateFields = AssetSchema.parse({
            title: formData.get('title'),
            description: formData.get('description'),
            categoryId: Number(formData.get('categoryId')),
            fileUrl: formData.get('fileUrl'),
            thumbnailUrl: formData.get('thumbnailUrl') || formData.get('fileUrl')

        })
        await db.insert(asset).values({
            title: validateFields.title,
            description: validateFields.description,
            categoryId: validateFields.categoryId,
            fileUrl: validateFields.fileUrl,
            thumbnailUrl: validateFields.thumbnailUrl,
            isApproved: 'pending',
            userId: session.user.id,
        })
        revalidatePath("/dashboard/assets")
        return {
            success: true,
            message: "Asset uploaded successfully"
        }
    } catch (error) {
        console.log(error);
        return {
            success: false,
            message: "Error uploading asset"
        }

    }

}
export async function getUserAssets(userId: string) {
    const session = await auth.api.getSession({
        headers: await headers()
    })
    if (!session) {
        throw new Error("Unauthorized")
    }
    try {
        return await db.select().from(asset).where(eq(asset.userId, userId)).orderBy(asset.createdAt)
    } catch (error) {
        console.log(error);
        return []
    }
}

//get approved assets

export async function getPublicAssets() {
    try {
        return await db.select().from(asset).where(eq(asset.isApproved, "approved")).orderBy(desc(asset.createdAt))
    } catch (error) {
        console.log(error);
        return []
    }
}