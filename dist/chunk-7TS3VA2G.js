"use strict";Object.defineProperty(exports, "__esModule", {value: true}); var _class;







var _chunkIFJP4RAGjs = require('./chunk-IFJP4RAG.js');

// src/eightChar/ChildLimitInfo.ts
var ChildLimitInfo = class {
  
  
  
  
  
  
  
  constructor(startTime, endTime, yearCount, monthCount, dayCount, hourCount, minuteCount) {
    this.startTime = startTime;
    this.endTime = endTime;
    this.yearCount = yearCount;
    this.monthCount = monthCount;
    this.dayCount = dayCount;
    this.hourCount = hourCount;
    this.minuteCount = minuteCount;
  }
  getStartTime() {
    return this.startTime;
  }
  getEndTime() {
    return this.endTime;
  }
  getYearCount() {
    return this.yearCount;
  }
  getMonthCount() {
    return this.monthCount;
  }
  getDayCount() {
    return this.dayCount;
  }
  getHourCount() {
    return this.hourCount;
  }
  getMinuteCount() {
    return this.minuteCount;
  }
};

// src/eightChar/AbstractChildLimitProvider.ts
var AbstractChildLimitProvider = class {
  next(birthTime, addYear, addMonth, addDay, addHour, addMinute, addSecond) {
    let d = birthTime.getDay() + addDay;
    let h = birthTime.getHour() + addHour;
    let mi = birthTime.getMinute() + addMinute;
    let s = birthTime.getSecond() + addSecond;
    mi += ~~(s / 60);
    s %= 60;
    h += ~~(mi / 60);
    mi %= 60;
    d += ~~(h / 24);
    h %= 24;
    let sm = _chunkIFJP4RAGjs.SolarMonth.fromYm(birthTime.getYear() + addYear, birthTime.getMonth()).next(addMonth);
    let dc = sm.getDayCount();
    while (d > dc) {
      d -= dc;
      sm = sm.next(1);
      dc = sm.getDayCount();
    }
    return new ChildLimitInfo(birthTime, _chunkIFJP4RAGjs.SolarTime.fromYmdHms(sm.getYear(), sm.getMonth(), d, h, mi, s), addYear, addMonth, addDay, addHour, addMinute);
  }
};

// src/eightChar/Fortune.ts
var Fortune = class _Fortune extends _chunkIFJP4RAGjs.AbstractTyme {
  
  
  constructor(childLimit, index) {
    super();
    this.childLimit = childLimit;
    this.index = index;
  }
  static fromChildLimit(childLimit, index) {
    return new _Fortune(childLimit, index);
  }
  getAge() {
    return this.childLimit.getEndSixtyCycleYear().getYear() - this.childLimit.getStartSixtyCycleYear().getYear() + 1 + this.index;
  }
  /** @deprecated */
  getLunarYear() {
    return this.childLimit.getEndLunarYear().next(this.index);
  }
  getSixtyCycleYear() {
    return this.childLimit.getEndSixtyCycleYear().next(this.index);
  }
  getSixtyCycle() {
    const n = this.getAge();
    return this.childLimit.getEightChar().getHour().next(this.childLimit.isForward() ? n : -n);
  }
  getName() {
    return _chunkIFJP4RAGjs.I18n.getMessage(this.getSixtyCycle().getName());
  }
  next(n) {
    return _Fortune.fromChildLimit(this.childLimit, this.index + n);
  }
};

// src/eightChar/DecadeFortune.ts
var DecadeFortune = class _DecadeFortune extends _chunkIFJP4RAGjs.AbstractTyme {
  
  
  constructor(childLimit, index) {
    super();
    this.childLimit = childLimit;
    this.index = index;
  }
  static fromChildLimit(childLimit, index) {
    return new _DecadeFortune(childLimit, index);
  }
  getStartAge() {
    return this.childLimit.getEndSixtyCycleYear().getYear() - this.childLimit.getStartSixtyCycleYear().getYear() + 1 + this.index * 10;
  }
  getEndAge() {
    return this.getStartAge() + 9;
  }
  /** @deprecated */
  getStartLunarYear() {
    return this.childLimit.getEndLunarYear().next(this.index * 10);
  }
  /** @deprecated */
  getEndLunarYear() {
    return this.getStartLunarYear().next(9);
  }
  getStartSixtyCycleYear() {
    return this.childLimit.getEndSixtyCycleYear().next(this.index * 10);
  }
  getEndSixtyCycleYear() {
    return this.getStartSixtyCycleYear().next(9);
  }
  getSixtyCycle() {
    return this.childLimit.getEightChar().getMonth().next(this.childLimit.isForward() ? this.index + 1 : -this.index - 1);
  }
  getName() {
    return _chunkIFJP4RAGjs.I18n.getMessage(this.getSixtyCycle().getName());
  }
  next(n) {
    return _DecadeFortune.fromChildLimit(this.childLimit, this.index + n);
  }
  getStartFortune() {
    return Fortune.fromChildLimit(this.childLimit, this.index * 10);
  }
};

// src/eightChar/DefaultChildLimitProvider.ts
var DefaultChildLimitProvider = class extends AbstractChildLimitProvider {
  getInfo(birthTime, term) {
    let seconds = Math.abs(term.getJulianDay().getSolarTime().subtract(birthTime));
    const year = ~~(seconds / 259200);
    seconds %= 259200;
    const month = ~~(seconds / 21600);
    seconds %= 21600;
    const day = ~~(seconds / 720);
    seconds %= 720;
    const hour = ~~(seconds / 30);
    seconds %= 30;
    const minute = seconds * 2;
    return this.next(birthTime, year, month, day, hour, minute, 0);
  }
};

// src/eightChar/ChildLimit.ts
var ChildLimit = (_class = class _ChildLimit {
  static __initStatic() {this.provider = new DefaultChildLimitProvider()}
  
  
  
  
  constructor(birthTime, gender) {
    this.gender = gender;
    this.eightChar = birthTime.getLunarHour().getEightChar();
    const yang = 1 /* YANG */ == this.eightChar.getYear().getHeavenStem().getYinYang();
    const man = 1 /* MAN */ == gender;
    this.forward = yang && man || !yang && !man;
    let term = birthTime.getTerm();
    if (!term.isJie()) {
      term = term.next(-1);
    }
    if (this.forward) {
      term = term.next(2);
    }
    this.info = _ChildLimit.provider.getInfo(birthTime, term);
  }
  static fromSolarTime(birthTime, gender) {
    return new _ChildLimit(birthTime, gender);
  }
  getEightChar() {
    return this.eightChar;
  }
  getGender() {
    return this.gender;
  }
  getYearCount() {
    return this.info.getYearCount();
  }
  getMonthCount() {
    return this.info.getMonthCount();
  }
  getDayCount() {
    return this.info.getDayCount();
  }
  getHourCount() {
    return this.info.getHourCount();
  }
  getMinuteCount() {
    return this.info.getMinuteCount();
  }
  getStartTime() {
    return this.info.getStartTime();
  }
  getEndTime() {
    return this.info.getEndTime();
  }
  isForward() {
    return this.forward;
  }
  getStartDecadeFortune() {
    return DecadeFortune.fromChildLimit(this, 0);
  }
  getDecadeFortune() {
    return DecadeFortune.fromChildLimit(this, -1);
  }
  getStartFortune() {
    return Fortune.fromChildLimit(this, 0);
  }
  /** @deprecated */
  getEndLunarYear() {
    return _chunkIFJP4RAGjs.LunarYear.fromYear(this.getStartTime().getLunarHour().getYear() + this.getEndTime().getYear() - this.getStartTime().getYear());
  }
  getStartSixtyCycleYear() {
    return _chunkIFJP4RAGjs.SixtyCycleYear.fromYear(this.getStartTime().getYear());
  }
  getEndSixtyCycleYear() {
    return _chunkIFJP4RAGjs.SixtyCycleYear.fromYear(this.getEndTime().getYear());
  }
  getStartAge() {
    return 1;
  }
  getEndAge() {
    const n = this.getEndSixtyCycleYear().getYear() - this.getStartSixtyCycleYear().getYear();
    return Math.max(n, 1);
  }
}, _class.__initStatic(), _class);

// src/eightChar/China95ChildLimitProvider.ts
var China95ChildLimitProvider = class extends AbstractChildLimitProvider {
  getInfo(birthTime, term) {
    let minutes = ~~(Math.abs(term.getJulianDay().getSolarTime().subtract(birthTime)) / 60);
    const year = ~~(minutes / 4320);
    minutes %= 4320;
    const month = ~~(minutes / 360);
    minutes %= 360;
    const day = ~~(minutes / 12);
    return this.next(birthTime, year, month, day, 0, 0, 0);
  }
};

// src/eightChar/LunarSect1ChildLimitProvider.ts
var LunarSect1ChildLimitProvider = class extends AbstractChildLimitProvider {
  getInfo(birthTime, term) {
    const termTime = term.getJulianDay().getSolarTime();
    let end = termTime;
    let start = birthTime;
    if (birthTime.isAfter(termTime)) {
      end = birthTime;
      start = termTime;
    }
    const endTimeZhiIndex = end.getHour() == 23 ? 11 : end.getLunarHour().getIndexInDay();
    const startTimeZhiIndex = start.getHour() == 23 ? 11 : start.getLunarHour().getIndexInDay();
    let hourDiff = endTimeZhiIndex - startTimeZhiIndex;
    let dayDiff = end.getSolarDay().subtract(start.getSolarDay());
    if (hourDiff < 0) {
      hourDiff += 12;
      dayDiff--;
    }
    const monthDiff = ~~(hourDiff * 10 / 30);
    let month = dayDiff * 4 + monthDiff;
    const day = hourDiff * 10 - monthDiff * 30;
    const year = ~~(month / 12);
    month = month - year * 12;
    return this.next(birthTime, year, month, day, 0, 0, 0);
  }
};

// src/eightChar/LunarSect2ChildLimitProvider.ts
var LunarSect2ChildLimitProvider = class extends AbstractChildLimitProvider {
  getInfo(birthTime, term) {
    let minutes = ~~(Math.abs(term.getJulianDay().getSolarTime().subtract(birthTime)) / 60);
    const year = ~~(minutes / 4320);
    minutes %= 4320;
    const month = ~~(minutes / 360);
    minutes %= 360;
    const day = ~~(minutes / 12);
    minutes %= 12;
    const hour = minutes * 2;
    return this.next(birthTime, year, month, day, hour, 0, 0);
  }
};

// src/eightChar/LunarSect2EightCharProvider.ts
var LunarSect2EightCharProvider = class {
  getEightChar(hour) {
    const h = hour.getSixtyCycleHour();
    return new (0, _chunkIFJP4RAGjs.EightChar)(h.getYear(), h.getMonth(), hour.getLunarDay().getSixtyCycle(), h.getSixtyCycle());
  }
};












exports.ChildLimitInfo = ChildLimitInfo; exports.AbstractChildLimitProvider = AbstractChildLimitProvider; exports.Fortune = Fortune; exports.DecadeFortune = DecadeFortune; exports.DefaultChildLimitProvider = DefaultChildLimitProvider; exports.ChildLimit = ChildLimit; exports.China95ChildLimitProvider = China95ChildLimitProvider; exports.LunarSect1ChildLimitProvider = LunarSect1ChildLimitProvider; exports.LunarSect2ChildLimitProvider = LunarSect2ChildLimitProvider; exports.LunarSect2EightCharProvider = LunarSect2EightCharProvider;
//# sourceMappingURL=chunk-7TS3VA2G.js.map