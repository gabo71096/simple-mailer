import Tiptap from "./rich-text";
import H1 from "./typography/h1";
import {
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormDescription,
  FormMessage,
} from "./ui/form";
import { Input } from "./ui/input";

export default function Email({ form }) {
  return (
    <>
      <H1 className="text-center">Email</H1>
      <FormField
        control={form.control}
        name="recipients"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Recipients</FormLabel>
            <FormControl>
              <Input
                placeholder="test@test.com"
                {...field}
                onChange={(e) => {
                  field.onChange(e.target.value.split(","));
                }}
              />
            </FormControl>
            <FormDescription>Comma separated addresses.</FormDescription>
            <FormMessage />
          </FormItem>
        )}
      />
      <FormField
        control={form.control}
        name="subject"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Subject</FormLabel>
            <FormControl>
              <Input placeholder="About" {...field} />
            </FormControl>
            <FormDescription>Tell them what's this about.</FormDescription>
            <FormMessage />
          </FormItem>
        )}
      />
      <FormField
        control={form.control}
        name="body"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Body</FormLabel>
            <FormControl>
              <Tiptap onChange={field.onChange} form={form} />
            </FormControl>
            <FormDescription>Your actual message.</FormDescription>
            <FormMessage />
          </FormItem>
        )}
      />
    </>
  );
}
