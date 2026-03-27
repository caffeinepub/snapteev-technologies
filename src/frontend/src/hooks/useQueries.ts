import { useMutation } from "@tanstack/react-query";
import { useActor } from "./useActor";

export function useSubmitLead() {
  const { actor } = useActor();
  return useMutation({
    mutationFn: async (data: {
      name: string;
      phone: string;
      business: string;
      message: string;
    }) => {
      if (!actor) throw new Error("Not connected");
      await actor.submitLead(
        data.name,
        data.phone,
        data.business,
        data.message,
      );
    },
  });
}
