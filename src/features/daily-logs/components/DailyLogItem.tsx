import {
  Item,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemTitle,
} from "@/components/ui/item";
import { getMoodByTheme, type MoodTheme } from "@/constants/moods";
import { format } from "date-fns";

const dummy = [
  {
    id: 1,
    date: new Date(),
    notes: "Productive coding session, solved the API bug!",
    mood: "great",
    habits: 4,
  },
  {
    id: 2,
    date: new Date(),
    notes: "Tired after work, rested early.",
    mood: "okay",
    habits: 2,
  },
  {
    id: 3,
    date: new Date(),
    notes: "Got a short run in, read 12 pages.",
    mood: "good",
    habits: 3,
  },
  {
    id: 4,
    date: new Date(),
    notes: "Completed a weekend project setup.",
    mood: "great",
    habits: 4,
  },
  {
    id: 5,
    date: new Date(),
    notes: "Was not able to do anything.",
    mood: "rough",
    habits: 0,
  },
];

export const DailyLogItem = () => {
  return (
    <div className="w-full min-w-0">
      <ItemGroup className="w-full min-w-0 gap-1">
        {dummy.map((item) => (
          <Item
            key={item.id}
            variant="outline"
            role="listitem"
            className="w-full-min-w-0"
            render={
              <a href="#" className="block w-full min-w-0">
                {/* <ItemMedia variant="image"></ItemMedia> */}
                <ItemContent className="w-full min-w-0">
                  <ItemTitle className="flex w-full min-w-0 items-center gap-2">
                    <span className="shrink-0">
                      {format(
                        new Date(
                          new Date().setDate(item.date.getDate() - item.id)
                        ),
                        "LLL d"
                      )}
                    </span>
                    <div
                      data-theme={item.mood}
                      className="shrink-0 bg-(--bg-surface) px-2 py-[1.5px] rounded-full text-(--text-on-surface) font-normal text-xs"
                    >
                      {getMoodByTheme(item.mood as MoodTheme).label}{" "}
                      {getMoodByTheme(item.mood as MoodTheme).emoji}
                    </div>
                    <ItemDescription className="ml-auto shrink-0 text-primary">
                      Habits: {item.habits}/4
                    </ItemDescription>
                  </ItemTitle>
                  <ItemDescription className="min-w-0 truncate">
                    {item.notes}
                  </ItemDescription>
                </ItemContent>
              </a>
            }
          />
        ))}
      </ItemGroup>
    </div>
  );
};
