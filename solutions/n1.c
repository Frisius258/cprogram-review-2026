#include <stdio.h>
#include <string.h>

int is_prime(int n) {
    int i;
    if (n < 2) return 0;
    for (i = 2; i * i <= n; i++) if (n % i == 0) return 0;
    return 1;
}

int is_pal(int n) {
    int t = n, rev = 0;
    while (t > 0) { rev = rev * 10 + t % 10; t /= 10; }
    return rev == n;
}

int main(void) {
    int L, R, i, count = 0;
    if (scanf("%d%d", &L, &R) != 2) return 0;
    for (i = L; i <= R; i++) {
        if (is_prime(i) && is_pal(i)) { printf("%d\n", i); count++; }
    }
    printf("count=%d\n", count);
    return 0;
}
