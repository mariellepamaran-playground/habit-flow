import { Button } from "@/components/ui/button";
import { MOODS } from "@/constants/moods";

export const MoodSelector = () => {
  return (
    <section id="mood-selector" className="flex flex-col gap-2">
      <h5>How are you feeling today?</h5>
      <div className="grid grid-cols-5 gap-2">
        {MOODS.map((item) => (
          <Button
            key={item.theme}
            variant="ghost"
            size="icon"
            className="flex-col w-auto h-18 bg-(--bg-surface)"
            data-theme={item.theme}
          >
            <span className="text-base">{item.emoji}</span>
            <span className="font-normal">{item.label}</span>
          </Button>
        ))}
      </div>
    </section>
  );
};
