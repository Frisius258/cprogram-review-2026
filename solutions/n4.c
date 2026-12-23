#include <stdio.h>

int main(void) {
    int n, i, up = 1, down = 1;
    long long prev, cur;
    if (scanf("%d", &n) != 1 || n <= 0) return 0;
    if (scanf("%lld", &prev) != 1) return 0;
    for (i = 1; i < n; i++) {
        if (scanf("%lld", &cur) != 1) return 0;
        if (cur > prev) up = down + 1;
        else if (cur < prev) down = up + 1;
        prev = cur;
    }
    printf("%d\n", up > down ? up : down);
    return 0;
}