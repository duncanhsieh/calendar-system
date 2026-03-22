import { DayUnit } from "./DayUnit";

export abstract class SecondUnit extends DayUnit {
    protected hour: number;
    protected minute: number;
    protected second: number;

    protected constructor(year: number, month: number, day: number, hour: number, minute: number, second: number) {
        super(year, month, day);
        this.hour = hour;
        this.minute = minute;
        this.second = second;
    }

    getHour(): number {
        return this.hour;
    }

    getMinute(): number {
        return this.minute;
    }

    getSecond(): number {
        return this.second;
    }

    static validate(_year: number, _month: number, _day: number, hour: number, minute: number, second: number): void {
        if (hour < 0 || hour > 23) {
            throw new Error(`illegal hour: ${hour}`);
        }

        if (minute < 0 || minute > 59) {
            throw new Error(`illegal minute: ${minute}`);
        }

        if (second < 0 || second > 59) {
            throw new Error(`illegal second: ${second}`);
        }
    }
}
