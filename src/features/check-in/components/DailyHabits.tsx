import { Checkbox } from "@/components/ui/checkbox";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";

const DUMMY_HABITS = [
  { text: "Drink 2L Water", checked: true },
  { text: "Code for 30 mins", checked: true },
  { text: "Read 10 pages", checked: false },
  { text: "15-min Stretch", checked: false },
] as const;

export const DailyHabits = () => {
  return (
    <section id="daily-habits" className="flex flex-col gap-2">
      <div className="flex">
        <h5>Daily Habits</h5>
        <span className="ml-auto inline-flex items-center justify-center px-2 py-[1.5px] text-gray-700 bg-gray-100 rounded-full font-medium">
          🔥 5 day streak
        </span>
      </div>
      <FieldGroup className="mx-auto gap-3">
        {DUMMY_HABITS.map((item, i) => (
          <Field orientation="horizontal">
            <Checkbox
              id={i + "_habit"}
              name={i + "_habit"}
              defaultChecked={item.checked}
            />
            <FieldLabel htmlFor={i + "_habit"} className="font-normal">
              {item.text}
            </FieldLabel>
          </Field>
        ))}
      </FieldGroup>
    </section>
  );
};
