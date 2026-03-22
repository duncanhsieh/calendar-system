import { MonthUnit } from "./MonthUnit";

export abstract class DayUnit extends MonthUnit {
    protected day: number;

    protected constructor(year: number, month: number, day: number) {
        super(year, month);
        this.day = day;
    }

    getDay(): number {
        return this.day;
    }
}
