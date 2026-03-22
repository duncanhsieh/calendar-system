import { SolarTime } from "../solar/SolarTime";

export class ChildLimitInfo {
    protected startTime: SolarTime;
    protected endTime: SolarTime;
    protected yearCount: number;
    protected monthCount: number;
    protected dayCount: number;
    protected hourCount: number;
    protected minuteCount: number;

    constructor(startTime: SolarTime, endTime: SolarTime, yearCount: number, monthCount: number, dayCount: number, hourCount: number, minuteCount: number) {
        this.startTime = startTime;
        this.endTime = endTime;
        this.yearCount = yearCount;
        this.monthCount = monthCount;
        this.dayCount = dayCount;
        this.hourCount = hourCount;
        this.minuteCount = minuteCount;
    }

    getStartTime(): SolarTime {
        return this.startTime;
    }

    getEndTime(): SolarTime {
        return this.endTime;
    }

    getYearCount(): number {
        return this.yearCount;
    }

    getMonthCount(): number {
        return this.monthCount;
    }

    getDayCount(): number {
        return this.dayCount;
    }

    getHourCount(): number {
        return this.hourCount;
    }

    getMinuteCount(): number {
        return this.minuteCount;
    }
}
