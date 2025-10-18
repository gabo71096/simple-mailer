import H1 from "./typography/h1";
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
    </>
  );
}
