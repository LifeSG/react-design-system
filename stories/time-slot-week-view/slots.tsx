import dayjs from "dayjs";
import type { TimeSlot } from "src/time-slot-bar";
import { CalendarHelper } from "src/util/calendar-helper";

import slotsData from "./slots-data.json";
import slotsDataMin from "./slots-data-minimum.json";

const slotsByDay = Object.values(slotsData) as TimeSlot[][];
const slotsByDayMin = Object.values(slotsDataMin) as TimeSlot[][];

export const getSlots = () => {
    const weekdays = CalendarHelper.generateDaysForCurrentWeek(dayjs());
    const slots: Record<string, TimeSlot[]> = {};
    weekdays.push(weekdays[weekdays.length - 1].add(1, "day"));
    slotsByDay.forEach((daySlots, i) => {
        if (i < weekdays.length)
            slots[weekdays[i].format("YYYY-MM-DD")] = daySlots;
    });
    return slots;
};

export const getSlotsMin = () => {
    const weekdays = CalendarHelper.generateDaysForCurrentWeek(dayjs());
    const slots: Record<string, TimeSlot[]> = {};
    slotsByDayMin.forEach((daySlots, i) => {
        if (i < weekdays.length)
            slots[weekdays[i].format("YYYY-MM-DD")] = daySlots;
    });
    return slots;
};
