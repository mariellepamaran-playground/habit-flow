import { Textarea } from "@/components/ui/textarea";

export const NotesInput = () => {
  return (
    <section id="notes-input" className="flex flex-col gap-2">
      <h5>Optional Notes</h5>
      <Textarea placeholder="Reflections, highlights, or thoughts on today..."></Textarea>
    </section>
  );
};
