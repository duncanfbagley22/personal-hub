"use server";

import { redirect } from "next/navigation";
import { requirePasswordStep } from "@/lib/auth";

export type SetupState = {
  error?: string;
  factorId?: string;
  qrCode?: string;
  secret?: string;
};

export type VerifyState = { error?: string };

export async function startSetup(): Promise<SetupState> {
  const { supabase } = await requirePasswordStep();

  const { data: factors, error: listError } =
    await supabase.auth.mfa.listFactors();
  if (listError) return { error: listError.message };
  if (factors.totp.length > 0) redirect("/mfa");

  // Clear any half-finished setup so the name can be reused.
  for (const factor of factors.all) {
    if (factor.factor_type === "totp" && factor.status === "unverified") {
      await supabase.auth.mfa.unenroll({ factorId: factor.id });
    }
  }

  const { data, error } = await supabase.auth.mfa.enroll({
    factorType: "totp",
    friendlyName: "Personal Hub",
  });
  if (error) return { error: error.message };

  return {
    factorId: data.id,
    qrCode: data.totp.qr_code,
    secret: data.totp.secret,
  };
}

export async function verifyCode(
  _previous: VerifyState,
  formData: FormData,
): Promise<VerifyState> {
  const { supabase } = await requirePasswordStep();

  const { error } = await supabase.auth.mfa.challengeAndVerify({
    factorId: String(formData.get("factorId") ?? ""),
    code: String(formData.get("code") ?? "").trim(),
  });
  if (error) return { error: "That code didn't work. Try the newest one." };

  redirect("/");
}
