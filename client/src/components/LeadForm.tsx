import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertLeadSchema, type InsertLead } from "@shared/schema";
import { useCreateLead } from "@/hooks/use-marketing";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Loader2 } from "lucide-react";

export function LeadForm({ onSuccess }: { onSuccess?: () => void }) {
  const { mutate, isPending } = useCreateLead();
  
  const form = useForm<InsertLead>({
    resolver: zodResolver(insertLeadSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
    }
  });

  const onSubmit = (data: InsertLead) => {
    mutate(data, {
      onSuccess: () => {
        form.reset();
        onSuccess?.();
      }
    });
  };

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
      <div className="space-y-2">
        <Input 
          placeholder="Ваше имя" 
          {...form.register("name")} 
          className="bg-zinc-900 border-zinc-800 h-12" 
        />
        {form.formState.errors.name && (
          <p className="text-red-500 text-xs">{form.formState.errors.name.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <Input 
          type="email" 
          placeholder="Email" 
          {...form.register("email")} 
          className="bg-zinc-900 border-zinc-800 h-12"
        />
        {form.formState.errors.email && (
          <p className="text-red-500 text-xs">{form.formState.errors.email.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <Input 
          type="tel" 
          placeholder="Телефон" 
          {...form.register("phone")} 
          className="bg-zinc-900 border-zinc-800 h-12"
        />
        {form.formState.errors.phone && (
          <p className="text-red-500 text-xs">{form.formState.errors.phone.message}</p>
        )}
      </div>

      <Button 
        type="submit" 
        disabled={isPending}
        className="w-full h-12 text-lg font-bold uppercase bg-primary hover:bg-primary/80 transition-all"
      >
        {isPending ? <Loader2 className="animate-spin mr-2" /> : "Отправить заявку"}
      </Button>
      <p className="text-xs text-muted-foreground text-center">
        Нажимая кнопку, вы соглашаетесь с политикой конфиденциальности.
      </p>
    </form>
  );
}
