import { YearUnit } from "./YearUnit";

export abstract class MonthUnit extends YearUnit {
    protected month: number;

    protected constructor(year: number, month: number) {
        super(year);
        this.month = month;
    }

    getMonth(): number {
        return this.month;
    }
}
