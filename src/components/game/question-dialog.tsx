import { useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";

const MAX_QUESTION_LENGTH = 500;

/** Asks for the text of one of the player's own questions (new or edited). */
export function QuestionDialog({
  open,
  onOpenChange,
  initialText = "",
  mode,
  onSubmit,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  initialText?: string;
  mode: "add" | "edit";
  onSubmit: (text: string) => void;
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="rounded-2xl border-foreground sm:max-w-md">
        <DialogHeader className="text-left">
          <DialogTitle className="text-2xl">
            {mode === "add" ? "Add another question" : "Edit your question"}
          </DialogTitle>
          <DialogDescription>
            Your own questions get their own cards and interpretation. They have no prepared truth.
          </DialogDescription>
        </DialogHeader>
        {/* Mounted with the dialog, so the field starts from the current text each time. */}
        <QuestionForm initialText={initialText} mode={mode} onSubmit={onSubmit} />
      </DialogContent>
    </Dialog>
  );
}

function QuestionForm({
  initialText,
  mode,
  onSubmit,
}: {
  initialText: string;
  mode: "add" | "edit";
  onSubmit: (text: string) => void;
}) {
  const [text, setText] = useState(initialText);
  const [error, setError] = useState(false);

  const submit = (event: FormEvent) => {
    event.preventDefault();
    const value = text.trim();
    if (value === "") {
      setError(true);
      return;
    }
    onSubmit(value);
  };

  return (
    <form onSubmit={submit} noValidate className="space-y-4">
      <div>
        <label htmlFor="own-question" className="sr-only">
          Your question
        </label>
        <Input
          id="own-question"
          value={text}
          maxLength={MAX_QUESTION_LENGTH}
          onChange={(event) => {
            setText(event.target.value);
            setError(false);
          }}
          placeholder="e.g. Does he think about her?"
          aria-invalid={error || undefined}
          aria-describedby={error ? "own-question-error" : undefined}
          className="h-12 rounded-lg border-input text-base shadow-none focus-visible:ring-2 md:text-base"
        />
        {error ? (
          <p id="own-question-error" role="alert" className="mt-2 text-sm font-semibold">
            Please type a question first.
          </p>
        ) : null}
      </div>
      <Button type="submit" size="xl">
        {mode === "add" ? "Add question" : "Save question"}
      </Button>
    </form>
  );
}
