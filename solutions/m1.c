#include <stdio.h>

int is_prime(int n) {
    int i;
    if (n < 2) return 0;
    for (i = 2; i * i <= n; i++)
        if (n % i == 0) return 0;
    return 1;
}

int main(void) {
    int L, R, count = 0, i;
    if (scanf("%d%d", &L, &R) != 2) return 0;
    for (i = L; i <= R; i++) {
        if (is_prime(i)) {
            if (count % 5 != 0) putchar(' ');
            printf("%d", i);
            count++;
            if (count % 5 == 0) putchar('\n');
        }
    }
    if (count % 5 != 0) putchar('\n');
    printf("count=%d\n", count);
    return 0;
}
