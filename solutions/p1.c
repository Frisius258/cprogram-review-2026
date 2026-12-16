#include <stdio.h>

int digits(int n) {
    int d = 0;
    while (n > 0) { d++; n /= 10; }
    return d;
}

int is_self_power(int n) {
    int d = digits(n), t = n, sum = 0, i, digit, p;
    while (t > 0) {
        digit = t % 10;
        p = 1;
        for (i = 0; i < d; i++) p *= digit;
        sum += p;
        t /= 10;
    }
    return sum == n;
}

int main(void) {
    int L, R, i, count = 0;
    if (scanf("%d%d", &L, &R) != 2) return 0;
    for (i = L; i <= R; i++) {
        if (is_self_power(i)) { printf("%d\n", i); count++; }
    }
    printf("count=%d\n", count);
    return 0;
}
