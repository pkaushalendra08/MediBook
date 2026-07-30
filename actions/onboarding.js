"use server";

import { db } from "@/lib/prisma";
import { auth, clerkClient } from "@clerk/nextjs/server";
import { onboardingSchema } from "@/lib/schema";

export async function completeOnboarding(data) {
  try {
    const { userId: clerkUserId } = await auth();
    if (!clerkUserId) {
      throw new Error("Unauthorized");
    }

    const validatedData = onboardingSchema.parse(data);

    // Fetch user details from Clerk to get email if needed, or assume it's created via webhooks?
    // In many apps, webhooks sync the user, but if not, we can create or update it here.
    const client = await clerkClient();
    const clerkUser = await client.users.getUser(clerkUserId);
    const email = clerkUser.emailAddresses[0]?.emailAddress;

    if (!email) {
      throw new Error("No email found for user");
    }

    const { role, name, phone, dob, ...profileData } = validatedData;

    // Use a transaction to ensure both User and Profile are created
    await db.$transaction(async (tx) => {
      // Upsert User
      const user = await tx.user.upsert({
        where: { clerkUserId },
        update: {
          name,
          phone,
          dob: new Date(dob),
          role,
        },
        create: {
          clerkUserId,
          email,
          name,
          phone,
          dob: new Date(dob),
          role,
        },
      });

      if (role === "DOCTOR") {
        await tx.doctor.upsert({
          where: { userId: user.id },
          update: {
            specialty: profileData.specialty,
            experience: profileData.experience,
            bio: profileData.bio,
            clinicAddress: profileData.clinicAddress,
            consultationFee: profileData.consultationFee,
          },
          create: {
            userId: user.id,
            specialty: profileData.specialty,
            experience: profileData.experience,
            bio: profileData.bio,
            clinicAddress: profileData.clinicAddress,
            consultationFee: profileData.consultationFee,
          },
        });
      } else {
        await tx.patient.upsert({
          where: { userId: user.id },
          update: {
            bloodGroup: profileData.bloodGroup,
            emergencyPhone: profileData.emergencyPhone,
          },
          create: {
            userId: user.id,
            bloodGroup: profileData.bloodGroup,
            emergencyPhone: profileData.emergencyPhone,
          },
        });
      }
    });

    // Update Clerk Metadata
    await client.users.updateUserMetadata(clerkUserId, {
      publicMetadata: {
        role,
        onboarded: true,
      },
    });

    return { success: true };
  } catch (error) {
    console.error("Error in completeOnboarding:", error);
    return { success: false, error: error.message };
  }
}
