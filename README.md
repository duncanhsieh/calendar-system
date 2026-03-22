# Calendar System (Modularized Tyme)

> 一個現代化、模組化且支援多語系的專業曆法計算函式庫。

本專案基於開源專案 [Tyme](https://6tail.cn/tyme.html) 的優秀演算法進行深度優化與重新構建。我們向原作者 **6tail** 表達最誠摯的感謝，其領先的曆法計算邏輯奠定了本專案的基礎。

---

## ✨ 專案改進與特色

- **📦 深度模組化**：支援按需載入（Tree Shaking），大幅降低前端打包體積。
- **🌍 智能多語系 (I18n)**：內建整合繁簡轉換。若操作環境非簡中，則全自動切換為繁體顯示。
- **🇹🇼 民國年 (ROC) 支援**：支援 `getROCYear()`，完整提供「民國」與「民國前」格式，並採用中文大寫。
- **🛠️ 現代化建置**：支援 **ESM** 與 **CommonJS**，完整 TypeScript 型別定義。

---

## 🧪 模組 API 與 實戰範例

### 1. 公曆模組 (Solar)
計算與格里高利曆相關的各類資訊。

```typescript
import { SolarYear, SolarMonth, SolarDay, SolarTerm, SolarTime, JulianDay } from 'calendar-system/solar';

// SolarYear: 公曆年
const sYear = SolarYear.fromYear(2024);
console.log(sYear.isLeap());      // true (閏年)
console.log(sYear.getROCYear());  // 民國一百一十三年

// SolarMonth: 公曆月
const sMonth = SolarMonth.fromYm(2024, 2);
console.log(sMonth.getDayCount()); // 29 (閏月)

// SolarDay: 公曆日
const sDay = SolarDay.fromYmd(2024, 2, 10);
console.log(sDay.toString());      // 2024-02-10
console.log(sDay.getWeek().getName()); // 星期六

// SolarTerm: 二十四節氣
const term = SolarTerm.fromName(2024, '雨水');
console.log(term.getSolarDay().toString()); // 2024-02-19

// SolarTime: 公曆時刻
const sTime = SolarTime.fromYmdHms(2024, 2, 10, 15, 30, 0);
console.log(sTime.toString());     // 15:30:00

// JulianDay: 儒略日
const jd = sDay.getJulianDay();
console.log(jd.toString());        // 2460350.5
```

### 2. 農曆模組 (Lunar)
處理中國傳統農曆、閏月及時辰。

```typescript
import { LunarYear, LunarMonth, LunarDay, LunarHour } from 'calendar-system/lunar';

// LunarYear: 農曆年
const lYear = LunarYear.fromYear(2024);
console.log(lYear.getLeapMonth()); // 0 (無閏月)
console.log(lYear.getName());      // 農曆甲辰年

// LunarMonth: 農曆月
const lMonth = LunarMonth.fromYm(2024, 1);
console.log(lMonth.getName());     // 正月

// LunarDay: 農曆日
const lDay = LunarDay.fromYmd(2024, 1, 1);
console.log(lDay.toString());      // 二〇二四年正月初一

// LunarHour: 農曆時辰
const lHour = lDay.getLunarHour(13, 0);
console.log(lHour.getName());      // 未時
```

### 3. 干支循環模組 (SixtyCycle)
處理十天干、十二地支及六十甲子循環。

```typescript
import { SixtyCycle, HeavenStem, EarthBranch, SixtyCycleDay } from 'calendar-system/sixtyCycle';

// HeavenStem: 天干
const stem = HeavenStem.fromName('甲');
console.log(stem.getElement().getName()); // 木

// EarthBranch: 地支
const branch = EarthBranch.fromName('辰');
console.log(branch.getZodiac().getName()); // 龍

// SixtyCycle: 六十甲子
const cycle = SixtyCycle.fromName('甲辰');
console.log(cycle.getSound().getName());   // 佛燈火

// SixtyCycleDay: 干支日
const scDay = SixtyCycleDay.fromYmd(2024, 2, 10);
console.log(scDay.getHeavenStem().getName()); // 甲
```

### 4. 命理八字模組 (EightChar)
專業的八字排盤、大運與起運計算。

```typescript
import { EightChar, ChildLimit, DecadeFortune } from 'calendar-system/eightChar';
import { SolarTime } from 'calendar-system/solar';

const birth = SolarTime.fromYmdHms(1990, 5, 20, 10, 0, 0);
const lHour = birth.getSolarDay().getLunarDay().getLunarHour(birth.getHour(), birth.getMinute());

// EightChar: 八字排盤
const eightChar = new EightChar(lHour);
console.log(eightChar.toString()); // 庚午年 辛巳月 庚午日 辛巳時

// ChildLimit: 起運 (童限)
const childLimit = new ChildLimit(lHour);
console.log(childLimit.getYearCount()); // 6 (6歲起運)

// DecadeFortune: 大運
const fortune = new DecadeFortune(childLimit, 1); // 第一步大運
console.log(fortune.getName()); // 壬午
```

### 5. 民俗文化模組 (Culture)
提供超過 50 種擇日、神煞與宮位計算。

```typescript
import { Taboo, God, Direction, Zodiac, TwentyEightStar, NineStar } from 'calendar-system/culture';
import { LunarDay } from 'calendar-system/lunar';

const day = LunarDay.fromYmd(2024, 1, 1);

// Taboo: 宜忌
const taboo = Taboo.fromLunarDay(day);
console.log(taboo.getAdvises()); // 宜：祭祀、入學...

// God: 神煞
const god = God.fromLunarDay(day);
console.log(god.getName());      // 喜神

// Direction: 方位
const dir = Direction.fromIndex(0); // 喜神方位
console.log(dir.getName());      // 東北

// Zodiac: 生肖
const zodiac = Zodiac.fromIndex(0);
console.log(zodiac.getName());   // 鼠

// TwentyEightStar: 二十八宿
const star = TwentyEightStar.fromLunarDay(day);
console.log(star.getName());      // 室

// NineStar: 九星
const nStar = NineStar.fromLunarDay(day);
console.log(nStar.getColor());    // 白
```

### 6. 節日與假期模組 (Festival)
處理公曆、農曆節日及法定假。

```typescript
import { SolarFestival, LunarFestival, LegalHoliday } from 'calendar-system/festival';
import { SolarDay } from 'calendar-system/solar';

const sDay = SolarDay.fromYmd(2024, 1, 1);

// SolarFestival: 公曆節日
const sFests = SolarFestival.fromSolarDay(sDay);
console.log(sFests[0].getName()); // 元旦

// LegalHoliday: 法定假期
const holiday = LegalHoliday.fromSolarDay(sDay);
console.log(holiday?.isHoliday()); // true
```

### 7. 藏曆模組 (RabByung)
處理藏曆專有的饒迥循環與五行。

```typescript
import { RabByungYear, RabByungMonth, RabByungDay } from 'calendar-system/rabByung';

// RabByungYear: 藏曆年
const rYear = RabByungYear.fromYear(2024);
console.log(rYear.getName()); // 第十七饒迥木龍年

// RabByungDay: 藏曆日
const rDay = RabByungDay.fromYmd(2024, 1, 1);
console.log(rDay.toString()); // 第十七饒迥木龍年正月初一
```

---

## 📂 完整類別清單目錄

### • solar (公曆)
`SolarYear`, `SolarMonth`, `SolarDay`, `SolarTime`, `SolarTerm`, `SolarTermDay`, `SolarHalfYear`, `SolarSeason`, `SolarWeek`, `JulianDay`

### • lunar (農曆)
`LunarYear`, `LunarMonth`, `LunarDay`, `LunarHour`, `LunarSeason`, `LunarWeek`

### • sixtyCycle (干支)
`SixtyCycle`, `SixtyCycleYear`, `SixtyCycleMonth`, `SixtyCycleDay`, `SixtyCycleHour`, `HeavenStem`, `EarthBranch`, `HideHeavenStem`, `HideHeavenStemDay`

### • eightChar (命理)
`EightChar`, `ChildLimit`, `ChildLimitInfo`, `DecadeFortune`, `Fortune`, `Provider實體`

### • culture (民俗術數)
`Taboo`, `God`, `Luck`, `Duty`, `Terrain`, `TenStar`, `Zodiac`, `Phase`, `Constellation`, `Week`, `ThreePillars`, `Element`, `SixStar`, `MinorRen`, `SevenStar`, `Land`, `NineStar`, `Dipper`, `Nine`, `TwentyEightStar`, `Phenology`, `Sound`, `PengZu`, `Direction`, `Zone`, `Beast`, `Animal`, `Fetus`, `KitchenGodSteed` 等。

---

## 🛠️ 開發底層工具 (Base)
`import { ... } from 'calendar-system/base'`
- **I18n**: 全自動繁簡轉換引擎。
- **ChineseNumber**: 負責中文大寫數字轉換。
- **ShouXingUtil**: 壽星天文演算法核心。

---

## 📜 授權協議
本專案遵循與原專案相同的開源協議。

特別鳴謝：[6tail / Tyme](https://github.com/6tail/tyme4ts) 提供的優秀曆法演算法。
