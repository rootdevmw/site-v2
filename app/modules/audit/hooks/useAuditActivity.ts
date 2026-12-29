import { useQuery } from "@tanstack/react-query";
import { getAuditActivity } from "../api/audit.api";
import { retryRecordRequest } from "@/lib/utils/record-details";

export function useAuditActivity(
  params: { actorId: string; limit: number },
  enabled = true,
) {
  return useQuery({
    queryKey: ["audit-activity", params.actorId, params.limit],
    queryFn: ({ signal }) => getAuditActivity(params, signal),
    enabled,
    staleTime: 30000,
    retry: retryRecordRequest,
  });
}
