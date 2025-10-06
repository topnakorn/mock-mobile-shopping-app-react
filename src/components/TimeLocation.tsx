import { useState } from "react";
import { format } from "date-fns";
import { TimePickerDialog } from "@/components/TimePickerDialog";

export const TimeLocation = () => {
  const [showTimePicker, setShowTimePicker] = useState(false);
  const [selectedDateTime, setSelectedDateTime] = useState<{
    date: Date;
    time: string;
  } | null>(null);

  const handleTimeSelect = (date: Date, time: string) => {
    setSelectedDateTime({ date, time });
  };

  return (
    <>
      <div className="bg-muted px-4 py-3 flex items-center justify-between">
        <button
          onClick={() => setShowTimePicker(true)}
          className="flex items-center gap-2 hover:opacity-80 transition-opacity"
        >
          <div className="w-8 h-8 rounded-full border-2 border-border flex items-center justify-center">
            🕐
          </div>
          <span className="text-sm">
            {selectedDateTime
              ? `${format(selectedDateTime.date, "MMM d")} at ${selectedDateTime.time}`
              : "Select a time"}
          </span>
        </button>
        <div className="text-right">
          <p className="text-xs text-muted-foreground">Pick up in store</p>
          <p className="text-sm font-medium">Microsoft</p>
        </div>
      </div>

      <TimePickerDialog
        open={showTimePicker}
        onOpenChange={setShowTimePicker}
        onTimeSelect={handleTimeSelect}
      />
    </>
  );
};
