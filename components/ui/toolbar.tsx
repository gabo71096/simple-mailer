"use client";
import { useState } from "react";
import {
  Bold,
  Italic,
  Underline,
  AlignLeft,
  AlignCenter,
  AlignRight,
  List,
  ListOrdered,
  Link,
} from "lucide-react";
import { Toggle } from "@/components/ui/toggle";
import { Separator } from "./separator";
export default function Toolbar({ editor }) {
  const [formatting, setFormatting] = useState({
    bold: false,
    italic: false,
    underline: false,
    list: false,
    orderedList: false,
    link: false,
  });
  const [alignment, setAlignment] = useState<"left" | "center" | "right">(
    "left",
  );
  const toggleFormat = (format: keyof typeof formatting) => {
    setFormatting((prev) => ({
      ...prev,
      [format]: !prev[format],
    }));
  };
  const setAlign = (align: "left" | "center" | "right") => {
    setAlignment(align);
  };
  return (
    <div className="flex items-center gap-1 border rounded-sm p-1 mb-1 overflow-auto">
      {/* Text formatting */}
      <div className="flex items-center gap-1">
        <Toggle
          pressed={formatting.bold}
          onPressedChange={() => {
            toggleFormat("bold");
            editor.chain().focus().toggleBold().run();
          }}
          aria-label="Toggle bold"
          size="sm"
        >
          <Bold className="h-4 w-4" />
        </Toggle>
        <Toggle
          pressed={formatting.italic}
          onPressedChange={() => {
            toggleFormat("italic");
            editor.chain().focus().toggleItalic().run();
          }}
          aria-label="Toggle italic"
          size="sm"
        >
          <Italic className="h-4 w-4" />
        </Toggle>
        <Toggle
          pressed={formatting.underline}
          onPressedChange={() => {
            toggleFormat("underline");
            editor.chain().focus().toggleUnderline().run();
          }}
          aria-label="Toggle underline"
          size="sm"
        >
          <Underline className="h-4 w-4" />
        </Toggle>
      </div>

      <Separator orientation="vertical" className="h-6" />

      {/* Text alignment */}
      <div className="flex items-center gap-1">
        <Toggle
          pressed={alignment === "left"}
          onPressedChange={() => {
            setAlign("left")
            editor.chain().focus().toggleTextAlign("left").run()
          }}
          aria-label="Align left"
          size="sm"
        >
          <AlignLeft className="h-4 w-4" />
        </Toggle>
        <Toggle
          pressed={alignment === "center"}
          onPressedChange={() => {
            setAlign("center")
            editor.chain().focus().toggleTextAlign("center").run()
          }}
          aria-label="Align center"
          size="sm"
        >
          <AlignCenter className="h-4 w-4" />
        </Toggle>
        <Toggle
          pressed={alignment === "right"}
          onPressedChange={() => {
            setAlign("right")
            editor.chain().focus().toggleTextAlign("right").run()
          }}
          aria-label="Align right"
          size="sm"
        >
          <AlignRight className="h-4 w-4" />
        </Toggle>
      </div>

      <Separator orientation="vertical" className="h-6" />

      {/* Lists and links */}
      <div className="flex items-center gap-1">
        <Toggle
          pressed={formatting.list}
          onPressedChange={() => {
            toggleFormat("list");
            editor.chain().focus().toggleBulletList().run();
          }}
          aria-label="Toggle bullet list"
          size="sm"
        >
          <List className="h-4 w-4" />
        </Toggle>
        <Toggle
          pressed={formatting.orderedList}
          onPressedChange={() => {
            toggleFormat("orderedList");
            editor.chain().focus().toggleOrderedList().run();
          }}
          aria-label="Toggle numbered list"
          size="sm"
        >
          <ListOrdered className="h-4 w-4" />
        </Toggle>
        <Toggle
          pressed={formatting.link}
          onPressedChange={() => {
            toggleFormat("link");
            editor.chain().focus().toggleLink().run();
          }}
          aria-label="Insert link"
          size="sm"
        >
          <Link className="h-4 w-4" />
        </Toggle>
      </div>
    </div>
  );
}
