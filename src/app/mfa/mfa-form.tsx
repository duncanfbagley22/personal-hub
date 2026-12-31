"use client";

import { useActionState } from "react";
import {
  startSetup,
  verifyCode,
  type SetupState,
  type VerifyState,
} from "./actions";

const field = "rounded-md border border-neutral-400 bg-transparent px-3 py-2";

export default function MfaForm({ factorId }: { factorId?: string }) {
  const [setup, setupAction, starting] = useActionState<SetupState>(
    startSetup,
    {},
  );
  const [result, verifyAction, verifying] = useActionState<
    VerifyState,
    FormData
  >(verifyCode, {});

  const activeFactorId = factorId ?? setup.factorId;

  if (!activeFactorId) {
    return (
      <form action={setupAction} className="flex flex-col gap-3">
        <button className={field} type="submit" disabled={starting}>
          {starting ? "Starting…" : "Set up authenticator"}
        </button>
        {setup.error && <p role="alert">{setup.error}</p>}
      </form>
    );
  }

  return (
    <form action={verifyAction} className="flex flex-col gap-3">
      {setup.qrCode && (
        <>
          <p>Scan this in your authenticator app, then enter the code.</p>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={setup.qrCode}
            alt="Authenticator QR code"
            className="h-48 w-48 self-center bg-white p-2"
          />
          <p className="break-all text-sm">Or enter this key: {setup.secret}</p>
        </>
      )}
      <input type="hidden" name="factorId" value={activeFactorId} />
      <input
        className={field}
        name="code"
        inputMode="numeric"
        autoComplete="one-time-code"
        pattern="[0-9]{6}"
        maxLength={6}
        placeholder="6-digit code"
        required
      />
      <button className={field} type="submit" disabled={verifying}>
        {verifying ? "Checking…" : "Verify"}
      </button>
      {result.error && <p role="alert">{result.error}</p>}
    </form>
  );
}
