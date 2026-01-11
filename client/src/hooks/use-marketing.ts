import { useMutation, useQueryClient } from "@tanstack/react-query";
import { api, type InsertLead, type InsertDiagnostic } from "@shared/routes";
import { useToast } from "@/hooks/use-toast";

export function useCreateLead() {
  const { toast } = useToast();
  
  return useMutation({
    mutationFn: async (data: InsertLead) => {
      const res = await fetch(api.leads.create.path, {
        method: api.leads.create.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      
      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.message || "Something went wrong");
      }
      
      return api.leads.create.responses[201].parse(await res.json());
    },
    onSuccess: () => {
      toast({
        title: "Заявка отправлена!",
        description: "Мы свяжемся с вами в ближайшее время.",
      });
    },
    onError: (error) => {
      toast({
        title: "Ошибка",
        description: error.message,
        variant: "destructive",
      });
    },
  });
}

export function useSubmitDiagnostic() {
  const { toast } = useToast();

  return useMutation({
    mutationFn: async (data: InsertDiagnostic) => {
      const res = await fetch(api.diagnostic.submit.path, {
        method: api.diagnostic.submit.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.message || "Something went wrong");
      }

      return api.diagnostic.submit.responses[201].parse(await res.json());
    },
    onSuccess: () => {
      toast({
        title: "Диагностика завершена!",
        description: "Результаты отправлены на вашу почту.",
      });
    },
    onError: (error) => {
      toast({
        title: "Ошибка отправки",
        description: error.message,
        variant: "destructive",
      });
    },
  });
}
