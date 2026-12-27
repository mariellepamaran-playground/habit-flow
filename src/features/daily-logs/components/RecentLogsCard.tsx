import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DailyLogItem } from "./DailyLogItem";

export const RecentLogsCard = () => {
  return (
    <Card className="w-full">
      <CardHeader className="text-left">
        <CardTitle>Recent Daily Logs</CardTitle>
      </CardHeader>
      <CardContent>
        <DailyLogItem />
      </CardContent>
    </Card>
  );
};
