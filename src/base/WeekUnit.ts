import { MonthUnit } from "./MonthUnit";

export abstract class WeekUnit extends MonthUnit {
    protected index: number;
    protected start: number;

    protected constructor(year: number, month: number, index: number, start: number) {
        super(year, month);
        this.index = index;
        this.start = start;
    }

    getIndex(): number {
        return this.index;
    }

    getStart(): number {
        return this.start;
    }

    static validate(_year: number, _month: number, index: number, start: number): void {
        if (index < 0 || index > 5) {
            throw new Error(`illegal week index: ${index}`);
        }

        if (start < 0 || start > 6) {
            throw new Error(`illegal week start: ${start}`);
        }
    }
}
