/**
 * Chinese Number Utility
 */
export class ChineseNumber {
    static NAMES: string[] = ['零', '一', '二', '三', '四', '五', '六', '七', '八', '九'];
    static UNITS: string[] = ['', '十', '百', '千', '万', '亿'];

    static toChinese(n: number): string {
        if (n === 0) return this.NAMES[0];
        let s = '';
        let m = Math.abs(n);
        let unitPos = 0;
        let zero = true;
        while (m > 0) {
            const d = m % 10;
            if (d > 0) {
                s = this.NAMES[d] + this.UNITS[unitPos] + s;
                zero = false;
            } else {
                if (!zero) {
                    // Only insert one zero between digits
                    if (s.length > 0 && !s.startsWith(this.NAMES[0])) {
                        s = this.NAMES[0] + s;
                    }
                    zero = true;
                }
            }
            m = Math.floor(m / 10);
            unitPos++;
        }
        
        // Remove trailing zero if any
        if (s.endsWith(this.NAMES[0])) {
            s = s.substring(0, s.length - 1);
        }

        // Special case for 10-19: "一十一" -> "十一"
        if (s.startsWith('一十')) {
            s = s.substring(1);
        }
        
        return (n < 0 ? '负' : '') + s;
    }
}
