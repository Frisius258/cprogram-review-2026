#include <stdio.h>

static int has2(int x) {
    if (x < 0) x = -x;
    while (x > 0) { if (x % 10 == 2) return 1; x /= 10; }
    return 0;
}
static int leap(int y) {
    return (y % 4 == 0 && y % 100 != 0) || (y % 400 == 0);
}
int main(void) {
    int y1, y2, y, m, d, ans = 0;
    int mdays[13] = {0,31,28,31,30,31,30,31,31,30,31,30,31};
    if (scanf("%d%d", &y1, &y2) != 2) return 0;
    for (y = y1; y <= y2; y++) {
        int yd = has2(y);
        for (m = 1; m <= 12; m++) {
            int days = mdays[m];
            if (m == 2 && leap(y)) days = 29;
            for (d = 1; d <= days; d++) {
                if (yd || has2(m) || has2(d)) ans++;
            }
        }
    }
    printf("%d\n", ans);
    return 0;
}