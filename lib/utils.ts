import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const smtpTemplates = {
  gmail: {
    host: "smtp.gmail.com",
    port: "587",
  },
  outlook: {
    host: "smtp-mail.outlook.com",
    port: "587",
  },
  office365: {
    host: "smtp.office365.com",
    port: "587",
  },
};
