import { useMutation, useQueryClient } from "@tanstack/react-query";
import { showSuccess, showError } from "@/lib/toast";
import { importMembers } from "../api/member-import";

type BulkCreateVariables = {
  file: File;
};

export function useBulkCreateMembers() {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: ({ file }: BulkCreateVariables) => importMembers(file),
    onSuccess: (counts) => {
      showSuccess(`${counts.created} new member(s), ${counts.updated} updated, ${counts.skipped} skipped`);
      qc.invalidateQueries({ queryKey: ["members"] });
    },
    onError: () => {
      showError("Failed to import members");
    },
  });
}
