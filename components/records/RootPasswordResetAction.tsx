"use client";

import { useId, useState, type FormEvent } from "react";
import { useRootAccountPasswordReset } from "@/lib/hooks/useRootAccountPasswordReset";
import { Dialog } from "@/components/ui/Dialog";
import { InlineLoader } from "@/components/ui/InlineLoader";

export function RootPasswordResetAction({ userId, email, busy = false }: { userId: string; email: string; busy?: boolean }) {
  const passwordId = useId();
  const confirmationId = useId();
  const reset = useRootAccountPasswordReset();
  const [open, setOpen] = useState(false);
  const [password, setPassword] = useState("");
  const [confirmation, setConfirmation] = useState("");
  const [error, setError] = useState("");
  const [feedback, setFeedback] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (reset.isPending || busy) return;
    setError("");
    if (password !== confirmation) {
      setError("The passwords do not match.");
      return;
    }
    if (password.length < 6 || new TextEncoder().encode(password).length > 72 || password.includes("\0")) {
      setError("Use at least 6 characters and no more than 72 UTF-8 bytes.");
      return;
    }
    try {
      await reset.mutateAsync({ userId, password });
      setOpen(false);
      setPassword("");
      setConfirmation("");
      setFeedback("Password changed. Share the new password with the account holder privately.");
    } catch {
      setError("Could not reset the password. Check the account and try again.");
    }
  }

  return <div className="record-transition">
    <button type="button" className="record-button record-button-secondary" disabled={busy || reset.isPending} onClick={() => { setError(""); setFeedback(""); setOpen(true); }}>
      {reset.isPending ? <InlineLoader message="Resetting password…" /> : "Set a new password"}
    </button>
    {feedback && !open && <p className="record-action-feedback" role="status">{feedback}</p>}
    <Dialog open={open} onClose={() => { if (!reset.isPending) setOpen(false); }} closeDisabled={reset.isPending} title="Set a new password?" description={"This changes " + email + "’s password immediately and signs the account out on all devices."}>
      <form onSubmit={(event) => { void submit(event); }} className="space-y-4">
        <div>
          <label htmlFor={passwordId} className="mb-2 block text-sm font-semibold">New password</label>
          <input id={passwordId} type="password" autoComplete="new-password" className="record-input" value={password} onChange={(event) => setPassword(event.target.value)} required minLength={6} disabled={reset.isPending} />
          <p className="mt-2 text-xs leading-5 text-[#6c6257]">At least 6 characters, up to 72 UTF-8 bytes.</p>
        </div>
        <div>
          <label htmlFor={confirmationId} className="mb-2 block text-sm font-semibold">Confirm new password</label>
          <input id={confirmationId} type="password" autoComplete="new-password" className="record-input" value={confirmation} onChange={(event) => setConfirmation(event.target.value)} required minLength={6} disabled={reset.isPending} />
        </div>
        {error && <p role="alert" className="text-sm leading-6 text-red-700">{error}</p>}
        <div className="flex flex-wrap gap-3 pt-2">
          <button type="submit" className="record-button record-button-primary" disabled={reset.isPending || busy}>
            {reset.isPending ? <InlineLoader message="Resetting password…" /> : busy ? "Checking latest status…" : "Reset password"}
          </button>
          <button type="button" className="record-button record-button-secondary" disabled={reset.isPending} onClick={() => setOpen(false)}>Cancel</button>
        </div>
      </form>
    </Dialog>
  </div>;
}
