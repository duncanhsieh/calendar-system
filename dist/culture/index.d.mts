import { p as EventType, A as AbstractCulture, aj as SolarDay } from '../index-kEZJdUQ3.mjs';
export { c as Animal, B as Beast, e as Constellation, g as Dipper, h as Direction, i as Dog, j as DogDay, k as Duty, l as Ecliptic, o as Element, q as FetusDay, r as FetusEarthBranch, s as FetusHeavenStem, t as FetusMonth, u as God, K as KitchenGodSteed, L as Land, I as Luck, T as MinorRen, V as Nine, W as NineDay, X as NineStar, Y as PengZu, Z as PengZuEarthBranch, _ as PengZuHeavenStem, $ as Phase, a0 as PhaseDay, a1 as Phenology, a2 as PhenologyDay, a3 as PlumRain, a4 as PlumRainDay, aa as SevenStar, ac as SixStar, ad as Sixty, at as Sound, au as Taboo, av as Ten, aw as TenStar, ax as Terrain, ay as ThreePhenology, az as ThreePillars, aA as TwelveStar, aB as Twenty, aC as TwentyEightStar, aE as Week, aI as Zodiac, aJ as Zone } from '../index-kEZJdUQ3.mjs';

declare class EventBuilder {
    protected _name: string;
    protected data: string[];
    constructor();
    name(n: string): EventBuilder;
    static encodeType(t: EventType): string;
    protected content(t: EventType, a: number, b: number, c: number): EventBuilder;
    solarDay(solarMonth: number, solarDay: number, delayDays: number): EventBuilder;
    lunarDay(lunarMonth: number, lunarDay: number, delayDays: number): EventBuilder;
    solarWeek(solarMonth: number, weekIndex: number, week: number): EventBuilder;
    termDay(termIndex: number, delayDays: number): EventBuilder;
    termHeavenStem(termIndex: number, heavenStemIndex: number, delayDays: number): EventBuilder;
    termEarthBranch(termIndex: number, earthBranchIndex: number, delayDays: number): EventBuilder;
    startYear(year: number): EventBuilder;
    offset(days: number): EventBuilder;
    build(): Event;
}

declare class Event extends AbstractCulture {
    protected name: string;
    protected data: string;
    constructor(name: string, data: string);
    static validate(data: string): void;
    static builder(): EventBuilder;
    static fromName(name: string): Event | null;
    getType(): EventType;
    getName(): string;
    getData(): string;
    getStartYear(): number;
    static fromSolarDay(d: SolarDay): Event[];
    static all(): Event[];
    getSolarDay(year: number): SolarDay | null;
    getSolarDayBySolarDay(year: number): SolarDay | null;
    getSolarDayByLunarDay(year: number): SolarDay | null;
    getSolarDayByWeek(year: number): SolarDay | null;
    getSolarDayByTerm(year: number): SolarDay;
    getSolarDayByTermHeavenStem(year: number): SolarDay | null;
    getSolarDayByTermEarthBranch(year: number): SolarDay | null;
}

declare class EventManager {
    static REGEX: string;
    static DATA: string;
    static CHARS: string;
    static remove(name: string): void;
    static saveOrUpdate(name: string, data: string): void;
    static updateData(name: string, data: string): void;
    static update(name: string, e: Event): void;
}

export { Event, EventBuilder, EventManager };
