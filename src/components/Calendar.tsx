"use client";

import * as React from "react";
// import { addDays } from "date-fns";
// import { type DateRange } from "react-day-picker";

import { Calendar, CalendarDayButton } from "@/components/ui/calendar";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export function CalendarCustomDays() {
  const [selected, setSelected] = React.useState<Date>();
  // const [range, setRange] = React.useState<DateRange | undefined>({
  //   from: new Date(new Date().getFullYear(), 11, 8),
  //   to: addDays(new Date(new Date().getFullYear(), 11, 8), 10),
  // });

  return (
    <Card className="mx-auto w-fit p-0">
      <CardContent className="p-0">
        <Calendar
          mode="single"
          selected={selected}
          onSelect={setSelected}
          showOutsideDays={false}
          numberOfMonths={1}
          captionLayout="dropdown"
          classNames={{
            week: "flex w-full gap-1 mt-2",
          }}
          className="[--cell-size:--spacing(6)] md:[--cell-size:--spacing(9)]"
          formatters={{
            formatMonthDropdown: (date) => {
              return date.toLocaleString("default", { month: "long" });
            },
          }}
          components={{
            DayButton: ({ children, modifiers, day, ...props }) => {
              const moodTheme = ["great", "good", "okay", "low", "rough", ""];
              const randomMood =
                moodTheme[Math.floor(Math.random() * moodTheme.length)];
              const isTodayOrAfter = day.date.getDate() < new Date().getDate();

              return (
                <CalendarDayButton
                  day={day}
                  modifiers={modifiers}
                  {...props}
                  data-theme={isTodayOrAfter && randomMood}
                  className="bg-(--bg-surface)"
                >
                  {children}
                  {!modifiers.outside && (
                    <Badge variant="ghost" className="size-2 rounded-full p-0">
                      <span
                        data-theme={isTodayOrAfter && randomMood}
                        className={`size-full rounded-full bg-(--calendar-dot)`}
                      />
                    </Badge>
                  )}
                </CalendarDayButton>
              );
            },
          }}
        />
      </CardContent>
    </Card>
  );
}
