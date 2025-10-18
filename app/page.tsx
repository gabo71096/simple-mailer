"use client";

import { BackgroundGradient } from "@/components/ui/shadcn-io/background-gradient";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import z from "zod";
import SMTP from "@/components/smtp";
import { Form } from "@/components/ui/form";
import { Button } from "@/components/ui/button";
import Email from "@/components/email";
import { useForm } from "react-hook-form";

const formSchema = z.object({
  username: z.email(),
  password: z.string().min(16, "That doesn't look like an app password"),
  recipients: z
    .array(z.email())
    .min(1, "You have to input at least 1 recipient"),
  subject: z.string().min(1, "Subject can't be empty"),
  body: z.string().min(1, "Body can't be empty"),
});

export default function Home() {
  const [step, setStep] = useState(0);
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    mode: "onSubmit",
    defaultValues: {
      username: "",
      password: "",
      recipients: [],
      subject: "",
      body: "",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log(values);
  }

  return (
    <div className="flex items-center justify-center">
      <BackgroundGradient className="rounded-[22px] w-xs md:w-md p-4 md:p-6 bg-white dark:bg-zinc-900">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            {step === 0 && <SMTP form={form} />}
            {step === 1 && <Email form={form} />}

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
                <Button type="submit">Submit</Button>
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
