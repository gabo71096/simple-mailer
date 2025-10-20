import type { FieldErrors } from "react-hook-form";
import type z from "zod";
import type { formSchema } from "@/lib/schemas";

interface FormErrorsProps {
  errors: FieldErrors<z.infer<typeof formSchema>>;
}

export default function FormErrors({ errors }: FormErrorsProps) {
  return (
    <ul className="list-disc px-4 text-red-500 text-sm">
      {Object.values(errors).map((error, i) => (
        <li key={`error-${i}-${error.message}`}>{error.message}</li>
      ))}
    </ul>
  );
}
