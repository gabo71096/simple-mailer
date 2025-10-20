import z from "zod";

export const formSchema = z.object({
  username: z.email(),
  password: z.string().min(16, "That doesn't look like an app password"),
  host: z.string().min(1, "Invalid SMTP host"),
  port: z.string().min(1, "Ports have at least 1 digit"),
  recipients: z
    .array(z.email())
    .min(1, "You have to input at least 1 recipient"),
  subject: z.string().min(1, "Subject can't be empty"),
  body: z.string(),
});
