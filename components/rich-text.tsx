"use client";

import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import { TableKit } from "@tiptap/extension-table";
import { TextAlign } from "@tiptap/extension-text-align";
import Toolbar from "./ui/toolbar";

export default function Tiptap({ onChange, form }) {
  const editor = useEditor({
    editorProps: {
      attributes: {
        class: "outline-none",
      },
    },
    extensions: [
      StarterKit.configure({
        bulletList: { HTMLAttributes: { class: "list-disc px-4" } },
        orderedList: { HTMLAttributes: { class: "list-decimal px-4" } },
      }),
      TextAlign.configure({ types: ["heading", "paragraph"] }),
      TableKit.configure({ table: { HTMLAttributes: { class: "w-full" } } }),
    ],
    content: form.getValues("body"),
    // Don't render immediately on the server to avoid SSR issues
    immediatelyRender: false,
    onUpdate({ editor }) {
      onChange(editor.getHTML());
    },
  });

  return (
    <div className="border rounded-sm p-1">
      <Toolbar editor={editor} />
      <EditorContent editor={editor} />
    </div>
  );
}
