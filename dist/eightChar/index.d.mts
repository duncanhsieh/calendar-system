import { d as ChildLimitProvider, aq as SolarTime, ao as SolarTerm, C as ChildLimitInfo, b as AbstractTyme, S as LunarYear, ai as SixtyCycleYear, ae as SixtyCycle, m as EightChar, G as Gender, n as EightCharProvider, O as LunarHour } from '../index-kEZJdUQ3.mjs';

declare abstract class AbstractChildLimitProvider implements ChildLimitProvider {
    abstract getInfo(birthTime: SolarTime, term: SolarTerm): ChildLimitInfo;
    next(birthTime: SolarTime, addYear: number, addMonth: number, addDay: number, addHour: number, addMinute: number, addSecond: number): ChildLimitInfo;
}

declare class Fortune extends AbstractTyme {
    protected childLimit: ChildLimit;
    protected index: number;
    protected constructor(childLimit: ChildLimit, index: number);
    static fromChildLimit(childLimit: ChildLimit, index: number): Fortune;
    getAge(): number;
    /** @deprecated */
    getLunarYear(): LunarYear;
    getSixtyCycleYear(): SixtyCycleYear;
    getSixtyCycle(): SixtyCycle;
    getName(): string;
    next(n: number): Fortune;
}

declare class DecadeFortune extends AbstractTyme {
    protected childLimit: ChildLimit;
    protected index: number;
    protected constructor(childLimit: ChildLimit, index: number);
    static fromChildLimit(childLimit: ChildLimit, index: number): DecadeFortune;
    getStartAge(): number;
    getEndAge(): number;
    /** @deprecated */
    getStartLunarYear(): LunarYear;
    /** @deprecated */
    getEndLunarYear(): LunarYear;
    getStartSixtyCycleYear(): SixtyCycleYear;
    getEndSixtyCycleYear(): SixtyCycleYear;
    getSixtyCycle(): SixtyCycle;
    getName(): string;
    next(n: number): DecadeFortune;
    getStartFortune(): Fortune;
}

declare class ChildLimit {
    static provider: ChildLimitProvider;
    protected eightChar: EightChar;
    protected gender: Gender;
    protected forward: boolean;
    protected info: ChildLimitInfo;
    protected constructor(birthTime: SolarTime, gender: Gender);
    static fromSolarTime(birthTime: SolarTime, gender: Gender): ChildLimit;
    getEightChar(): EightChar;
    getGender(): Gender;
    getYearCount(): number;
    getMonthCount(): number;
    getDayCount(): number;
    getHourCount(): number;
    getMinuteCount(): number;
    getStartTime(): SolarTime;
    getEndTime(): SolarTime;
    isForward(): boolean;
    getStartDecadeFortune(): DecadeFortune;
    getDecadeFortune(): DecadeFortune;
    getStartFortune(): Fortune;
    /** @deprecated */
    getEndLunarYear(): LunarYear;
    getStartSixtyCycleYear(): SixtyCycleYear;
    getEndSixtyCycleYear(): SixtyCycleYear;
    getStartAge(): number;
    getEndAge(): number;
}

declare class China95ChildLimitProvider extends AbstractChildLimitProvider {
    getInfo(birthTime: SolarTime, term: SolarTerm): ChildLimitInfo;
}

declare class DefaultChildLimitProvider extends AbstractChildLimitProvider {
    getInfo(birthTime: SolarTime, term: SolarTerm): ChildLimitInfo;
}

declare class DefaultEightCharProvider implements EightCharProvider {
    getEightChar(hour: LunarHour): EightChar;
}

declare class LunarSect1ChildLimitProvider extends AbstractChildLimitProvider {
    getInfo(birthTime: SolarTime, term: SolarTerm): ChildLimitInfo;
}

declare class LunarSect2ChildLimitProvider extends AbstractChildLimitProvider {
    getInfo(birthTime: SolarTime, term: SolarTerm): ChildLimitInfo;
}

declare class LunarSect2EightCharProvider implements EightCharProvider {
    getEightChar(hour: LunarHour): EightChar;
}

export { AbstractChildLimitProvider, ChildLimit, ChildLimitInfo, China95ChildLimitProvider, DecadeFortune, DefaultChildLimitProvider, DefaultEightCharProvider, EightChar, Fortune, LunarSect1ChildLimitProvider, LunarSect2ChildLimitProvider, LunarSect2EightCharProvider };
