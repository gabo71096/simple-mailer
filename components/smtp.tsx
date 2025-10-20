import { smtpTemplates } from "@/lib/utils";
import H1 from "./typography/h1";
import { Button } from "./ui/button";
import {
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "./ui/form";
import { Input } from "./ui/input";

export default function SMTP({ form }) {
  function handleTemplate(e: React.MouseEvent<HTMLButtonElement>) {
    const type = e.currentTarget.dataset.type;
    if (!type) return;

    const config = smtpTemplates;
    if (type in config) {
      form.setValue("host", config[type as keyof typeof config].host);
      form.setValue("port", config[type as keyof typeof config].port);
    }
  }

  return (
    <>
      <H1 className="text-center">SMTP Details</H1>
      <FormField
        control={form.control}
        name="username"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Username</FormLabel>
            <FormControl>
              <Input placeholder="test@test.com" type="email" {...field} />
            </FormControl>
            <FormDescription>This is your email address.</FormDescription>
            <FormMessage />
          </FormItem>
        )}
      />
      <FormField
        control={form.control}
        name="password"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Password</FormLabel>
            <FormControl>
              <Input
                placeholder="Enter app password"
                type="password"
                {...field}
              />
            </FormControl>
            <FormDescription>
              You should generate an app password in your account.
            </FormDescription>
            <FormMessage />
          </FormItem>
        )}
      />
      <div>
        <FormLabel className="mb-2">SMTP Config Template</FormLabel>
        <div className="flex gap-2 overflow-auto">
          <Button
            data-type="gmail"
            onClick={handleTemplate}
            type="button"
            variant={"secondary"}
          >
            Gmail
          </Button>
          <Button
            data-type="outlook"
            onClick={handleTemplate}
            type="button"
            variant={"secondary"}
          >
            Outlook
          </Button>
          <Button
            data-type="office365"
            onClick={handleTemplate}
            type="button"
            variant={"secondary"}
          >
            Office 365
          </Button>
        </div>
      </div>
      <FormField
        control={form.control}
        name="host"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Host</FormLabel>
            <FormControl>
              <Input placeholder="smtp.gmail.com" type="text" {...field} />
            </FormControl>
            <FormDescription>This is your SMTP server host.</FormDescription>
            <FormMessage />
          </FormItem>
        )}
      />
      <FormField
        control={form.control}
        name="port"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Port</FormLabel>
            <FormControl>
              <Input placeholder="587" type="number" {...field} />
            </FormControl>
            <FormDescription>This is your SMTP server port.</FormDescription>
            <FormMessage />
          </FormItem>
        )}
      />
    </>
  );
}
