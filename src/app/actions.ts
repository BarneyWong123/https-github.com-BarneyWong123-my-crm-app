"use server"

import { prisma } from "@/lib/db"
import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"

export async function createContact(formData: FormData) {
    const firstName = formData.get("firstName") as string
    const lastName = formData.get("lastName") as string
    const email = formData.get("email") as string
    const phone = formData.get("phone") as string
    const jobTitle = formData.get("jobTitle") as string

    if (!firstName || !lastName) {
        throw new Error("First and Last Name are required")
    }

    await prisma.contact.create({
        data: {
            firstName,
            lastName,
            email,
            phone,
            jobTitle,
        },
    })

    revalidatePath("/contacts")
    redirect("/contacts")
}

export async function createCompany(formData: FormData) {
    const name = formData.get("name") as string
    const industry = formData.get("industry") as string
    const website = formData.get("website") as string
    const phone = formData.get("phone") as string

    if (!name) {
        throw new Error("Company Name is required")
    }

    await prisma.company.create({
        data: {
            name,
            industry,
            website,
            phone,
        },
    })

    revalidatePath("/companies")
    redirect("/companies")
}


