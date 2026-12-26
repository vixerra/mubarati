"use client";

import { Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";

import { Button, Input } from "~/components/ui";
import { fmtDate } from "~/lib/utils";
import { api } from "~/trpc/react";

export function RedeemForm() {
  const router = useRouter();
  const [code, setCode] = useState("");
  const redeem = api.billing.redeem.useMutation({
    onSuccess: (r) => {
      toast.success(`تم تفعيل ${r.plan} حتى ${fmtDate(r.endsAt)}`);
      setCode("");
      router.refresh();
    },
    onError: (e) => toast.error(e.message),
  });
  return (
    <form
      className="flex gap-2"
      onSubmit={(e) => {
        e.preventDefault();
        if (code.trim()) redeem.mutate({ code });
      }}
    >
      <Input
        id="activation-code"
        value={code}
        onChange={(e) => setCode(e.target.value.toUpperCase())}
        placeholder="MB-XXXX-XXXX"
        dir="ltr"
        autoComplete="off"
        className="text-center font-medium tracking-widest"
        aria-label="رمز التفعيل"
      />
      <Button type="submit" disabled={redeem.isPending || !code.trim()}>
        {redeem.isPending && <Loader2 className="size-4 animate-spin" />}فعّل
      </Button>
    </form>
  );
}
