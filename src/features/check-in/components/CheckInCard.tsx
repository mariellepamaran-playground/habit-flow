import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { format } from "date-fns";
import { MoodSelector } from "./MoodSelector";
import { DailyHabits } from "./DailyHabits";
import { NotesInput } from "./NotesInput";

export const CheckInCard = () => {
  return (
    <Card className="h-full">
      <CardHeader className="text-left">
        <CardTitle className="text-lg font-bold">Today's Check-In</CardTitle>
        <CardDescription>{format(new Date(), "EEEE, LLLL d")}</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col text-left gap-6 h-full">
        <MoodSelector />
        <DailyHabits />
        <NotesInput />

        <Button className="w-fit">Save Today's Entry</Button>
      </CardContent>
    </Card>
  );
};
