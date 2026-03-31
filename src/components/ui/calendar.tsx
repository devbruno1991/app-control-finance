"use client";

import * as React from "react";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { DayPicker, getDefaultClassNames } from "react-day-picker";

import { cn } from "@/lib/utils";

const defaultRdp = getDefaultClassNames();

export type CalendarProps = React.ComponentProps<typeof DayPicker>;

function Calendar({
  className,
  classNames,
  components,
  formatters,
  navLayout = "around",
  captionLayout = "label",
  ...props
}: CalendarProps) {
  return (
    <div className="minimal-range-calendar inline-block max-w-70 rounded-xl bg-white">
      <DayPicker
        navLayout={navLayout}
        captionLayout={captionLayout}
        className={cn("border-0 bg-transparent p-1.5 text-sm shadow-none", className)}
        classNames={{
          root: cn(defaultRdp.root, "inline-block w-full max-w-70"),
          months: cn(defaultRdp.months, "inline-block w-full"),
          month: cn(defaultRdp.month, "space-y-1"),
          month_caption: cn(
            defaultRdp.month_caption,
            "relative flex h-7 items-center justify-center font-semibold"
          ),
          caption_label: cn(
            defaultRdp.caption_label,
            "text-xs font-semibold tracking-tight text-slate-900"
          ),
          nav: cn(defaultRdp.nav, "w-full"),
          button_previous: cn(
            defaultRdp.button_previous,
            "size-6 rounded-md border border-slate-200/90 bg-white text-slate-500 shadow-none hover:bg-slate-50 hover:text-slate-700"
          ),
          button_next: cn(
            defaultRdp.button_next,
            "size-6 rounded-md border border-slate-200/90 bg-white text-slate-500 shadow-none hover:bg-slate-50 hover:text-slate-700"
          ),
          month_grid: cn(defaultRdp.month_grid, "border-collapse"),
          weekdays: cn(defaultRdp.weekdays, "mb-0"),
          weekday: cn(
            defaultRdp.weekday,
            "h-5 w-7 text-center text-[10px] font-medium lowercase text-slate-500"
          ),
          weeks: cn(defaultRdp.weeks, "gap-0"),
          week: cn(defaultRdp.week, ""),
          day: cn(defaultRdp.day, "p-0 text-center"),
          day_button: cn(
            defaultRdp.day_button,
            "mx-auto h-7 w-7 rounded-md p-0 text-[11px] font-medium text-slate-800 transition-colors hover:bg-slate-100"
          ),
          outside: cn(defaultRdp.outside, "text-slate-300"),
          disabled: cn(defaultRdp.disabled, "opacity-40"),
          hidden: cn(defaultRdp.hidden, ""),
          selected: cn(defaultRdp.selected, ""),
          today: cn(defaultRdp.today, ""),
          range_start: cn(defaultRdp.range_start, "rdp-range-pill-start"),
          range_middle: cn(defaultRdp.range_middle, "rdp-range-pill-middle"),
          range_end: cn(defaultRdp.range_end, "rdp-range-pill-end"),
          ...classNames,
        }}
        components={{
          Chevron: ({ orientation, className: chevronClass, ...chevronProps }) => {
            const Icon = orientation === "left" ? ChevronLeft : ChevronRight;
            return (
              <Icon
                className={cn("size-3", chevronClass)}
                strokeWidth={2}
                {...chevronProps}
              />
            );
          },
          ...components,
        }}
        formatters={{
          formatCaption: (month) =>
            format(month, "MMMM yyyy", { locale: ptBR }).toLowerCase(),
          formatWeekdayName: (weekday) =>
            format(weekday, "EEE", { locale: ptBR }).replace(/\.$/, "").toLowerCase(),
          ...formatters,
        }}
        locale={ptBR}
        {...props}
      />
    </div>
  );
}

Calendar.displayName = "Calendar";

export { Calendar };