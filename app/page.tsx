"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import type z from "zod";
import Email from "@/components/email";
import FormErrors from "@/components/form-errors";
import SMTP from "@/components/smtp";
import { Button } from "@/components/ui/button";
import { Form } from "@/components/ui/form";
import ButtonLoading from "@/components/ui/loading-button";
import { BackgroundGradient } from "@/components/ui/shadcn-io/background-gradient";
import { formSchema } from "@/lib/schemas";
import { type EmailResult, sendEmail } from "./actions";

export default function Home() {
  const [step, setStep] = useState(0);
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    mode: "onSubmit",
    defaultValues: {
      username: "",
      password: "",
      host: "",
      port: "",
      recipients: [],
      subject: "",
      body: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    const formData = new FormData();
    formData.append("username", values.username);
    formData.append("password", values.password);
    formData.append("host", values.host);
    formData.append("port", values.port);
    formData.append("recipients", values.recipients.join(","));
    formData.append("subject", values.subject);
    formData.append("body", values.body);

    const emailPromise = sendEmail(formData);

    toast.promise(emailPromise, {
      loading: "Sending email...",
      success: (response: EmailResult) => response.message,
      error: (response: EmailResult) => response.message,
    });

    await emailPromise;
  }

  return (
    <div className="flex items-center justify-center py-8">
      <BackgroundGradient className="rounded-[22px] w-xs md:w-md p-4 md:p-6 bg-white dark:bg-zinc-900">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <div className={`${step === 0 ? "block" : "hidden"} space-y-8`}>
              <SMTP form={form} />
            </div>
            <div className={`${step === 1 ? "block" : "hidden"} space-y-8`}>
              <Email form={form} />
            </div>

            {/* Errors */}
            {form.formState.errors && (
              <FormErrors errors={form.formState.errors} />
            )}

            {/* Navigation buttons */}
            <div className="flex justify-between">
              {step === 0 ? (
                <span></span>
              ) : (
                <Button
                  onClick={(e) => {
                    e.preventDefault();
                    setStep(step - 1);
                  }}
                  variant={"outline"}
                  type="button"
                >
                  Back
                </Button>
              )}
              {step === 1 ? (
                form.formState.isSubmitting ? (
                  <ButtonLoading />
                ) : (
                  <Button type="submit">Submit</Button>
                )
              ) : (
                <Button
                  onClick={(e) => {
                    e.preventDefault();
                    setStep(step + 1);
                  }}
                  type="button"
                >
                  Next
                </Button>
              )}
            </div>
          </form>
        </Form>
      </BackgroundGradient>
    </div>
  );
}
