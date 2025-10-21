"use server";

import nodemailer from "nodemailer";
import sanitize from "sanitize-html";
import { z } from "zod";
import { formSchema } from "@/lib/schemas";

export interface EmailResult {
  success: boolean;
  message: string;
  messageId: string | null;
  error: string | null;
  errors: string | null;
}

export async function sendEmail(formData: FormData): Promise<EmailResult> {
  try {
    // Parse and validate the request body
    const validatedData = formSchema.parse({
      username: formData.get("username"),
      password: formData.get("password"),
      host: formData.get("host"),
      port: formData.get("port"),
      recipients: String(formData.get("recipients")).split(","),
      subject: formData.get("subject"),
      body: formData.get("body"),
    });

    const { username, password, host, port, recipients, subject, body } =
      validatedData;

    // Create nodemailer transporter
    const transporter = nodemailer.createTransport({
      host: host, // Gmail SMTP server
      port: port,
      secure: port === "465", // true for 465, false for other ports
      auth: {
        user: username,
        pass: password, // This should be an app password for Gmail
      },
    });

    // Verify connection configuration
    await transporter.verify();

    // Email options
    const mailOptions = {
      from: username,
      to: recipients.join(","), // Convert array to comma-separated string
      subject: subject,
      html: sanitize(body, {
        allowedTags: sanitize.defaults.allowedTags.concat(["img"]),
      }), // Assuming body contains HTML content
      text: sanitize(body, { allowedTags: [] }), // Strip HTML tags for text version
    };

    // Send email
    const info = await transporter.sendMail(mailOptions);

    return {
      success: true,
      message: "Email sent successfully",
      messageId: info.messageId,
      error: null,
      errors: null,
    };
  } catch (error) {
    console.error("Email sending error:", error);

    // Handle validation errors
    if (error instanceof z.ZodError) {
      return {
        success: false,
        message: "Validation error",
        messageId: null,
        error: null,
        errors: error.message,
      };
    }

    // Handle nodemailer errors
    if (error instanceof Error) {
      return {
        success: false,
        message: "Failed to send email",
        messageId: null,
        error: error.message,
        errors: null,
      };
    }

    // Handle unknown errors
    return {
      success: false,
      message: "An unexpected error occurred",
      messageId: null,
      error: null,
      errors: null,
    };
  }
}
