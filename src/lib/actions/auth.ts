"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";

import { createClient } from "@/lib/supabase/server";

export async function login(formData: FormData) {
  const email = (formData.get("email") as string)?.trim();
  const password = formData.get("password") as string;
  const redirectTo = (formData.get("redirect") as string) || "/dashboard";

  if (!email || !password) {
    redirect(
      `/connexion?error=${encodeURIComponent("Veuillez renseigner votre email et votre mot de passe.")}`
    );
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });

  if (error) {
    redirect(
      `/connexion?error=${encodeURIComponent("Email ou mot de passe incorrect.")}&redirect=${encodeURIComponent(
        redirectTo
      )}`
    );
  }

  revalidatePath("/", "layout");
  redirect(redirectTo);
}

export async function signup(formData: FormData) {
  const nom = (formData.get("nom") as string)?.trim();
  const prenoms = (formData.get("prenoms") as string)?.trim();
  const email = (formData.get("email") as string)?.trim();
  const password = formData.get("password") as string;
  const confirmation = formData.get("confirmation") as string;
  const etablissementId = formData.get("etablissement_id") as string;

  if (!nom || !prenoms || !email || !password) {
    redirect(`/inscription?error=${encodeURIComponent("Veuillez remplir tous les champs requis.")}`);
  }

  if (password.length < 6) {
    redirect(
      `/inscription?error=${encodeURIComponent("Le mot de passe doit contenir au moins 6 caractères.")}`
    );
  }

  if (password !== confirmation) {
    redirect(`/inscription?error=${encodeURIComponent("Les mots de passe ne correspondent pas.")}`);
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        nom,
        prenoms,
        role: "etudiant",
        etablissement_id: etablissementId || null,
      },
    },
  });

  if (error) {
    const message =
      error.code === "user_already_exists"
        ? "Un compte existe déjà avec cet email."
        : "Impossible de créer le compte. Veuillez réessayer.";
    redirect(`/inscription?error=${encodeURIComponent(message)}`);
  }

  redirect(
    `/connexion?message=${encodeURIComponent(
      "Compte créé avec succès. Vous pouvez maintenant vous connecter."
    )}`
  );
}

export async function logout() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  revalidatePath("/", "layout");
  redirect("/");
}
