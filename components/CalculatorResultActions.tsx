"use client";

import { Send } from "lucide-react";
import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { Button } from "@/components/Button";
import { CopyButton } from "@/components/CopyButton";
import { LinkButton } from "@/components/LinkButton";
import { requestNav } from "@/content/navigation";
import { handOffCalculatorResult } from "@/lib/consultation/prefill";
import type { CalculatorResult } from "@/lib/consultation/schema";

export function CalculatorResultActions({ text, label, result }: {
  text: string;
  label?: string;
  result: CalculatorResult;
}) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  return (
    <div className="flex flex-wrap gap-2">
      <Button size="sm" icon={<Send />} loading={pending} onClick={() => {
        const id = handOffCalculatorResult(result);
        startTransition(() => router.push(`${requestNav.href}?result=${id}`));
      }}>
        ارسال نتیجه برای وکیل
      </Button>
      <LinkButton href={requestNav.href} variant="secondary" size="sm" className="max-xs:px-2">
        {requestNav.label}
      </LinkButton>
      <CopyButton text={text} label={label} />
    </div>
  );
}
