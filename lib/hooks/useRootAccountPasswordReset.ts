import { useMutation } from "@tanstack/react-query";
import { resetRootAccountPassword } from "@/lib/api/account-records";

export function useRootAccountPasswordReset() {
  return useMutation({
    mutationFn: ({ userId, password }: { userId: string; password: string }) => resetRootAccountPassword(userId, password),
    retry: false,
  });
}
