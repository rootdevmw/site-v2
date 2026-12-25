"use client";

import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { sendEmailDeliveryTest } from "@/lib/api/account-records";
import { InlineLoader } from "@/components/ui/InlineLoader";

export function EmailDeliveryTestAction({ email }: { email: string }) {
  const test = useMutation({ mutationFn: sendEmailDeliveryTest, retry: false });
  const [feedback, setFeedback] = useState<{ accepted: boolean; message: string } | null>(null);

  async function runTest() {
    if (test.isPending) return;
    setFeedback(null);
    try {
      const result = await test.mutateAsync();
      setFeedback({
        accepted: result.accepted,
        message: result.accepted
          ? `The ${result.provider} provider accepted a test email to ${email}. Check the inbox and spam folder.`
          : `The ${result.provider} provider did not accept the test email (${result.code ?? "MAIL_ERROR"}). Check the API delivery logs.`,
      });
    } catch {
      setFeedback({ accepted: false, message: "Could not run the email test. Check the API connection and logs." });
    }
  }

  return <div className="min-w-0">
    <p className="mb-1 max-w-[36ch] text-xs leading-5 text-[#6c6257]">Sends one test message to {email}.</p>
    <button type="button" className="record-button record-button-secondary" disabled={test.isPending} onClick={() => { void runTest(); }}>
      {test.isPending ? <InlineLoader message="Sending test email..." /> : "Send test email"}
    </button>
    {feedback && <p className="record-action-feedback max-w-[36ch]" role={feedback.accepted ? "status" : "alert"}>{feedback.message}</p>}
  </div>;
}
