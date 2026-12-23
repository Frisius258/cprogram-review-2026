#include <stdio.h>

int main(void) {
    int n, i;
    long long prev, cur, profit = 0;
    if (scanf("%d", &n) != 1 || n <= 0) return 0;
    if (scanf("%lld", &prev) != 1) return 0;
    for (i = 1; i < n; i++) {
        if (scanf("%lld", &cur) != 1) return 0;
        if (cur > prev) profit += cur - prev;
        prev = cur;
    }
    printf("%lld\n", profit);
    return 0;
}