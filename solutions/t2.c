#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n, i;
    if (scanf("%d", &n) != 1 || n <= 0) return 0;
    int *r = (int *)malloc(sizeof(int) * n);
    long long *c = (long long *)malloc(sizeof(long long) * n);
    if (r == NULL || c == NULL) return 0;
    for (i = 0; i < n; i++) if (scanf("%d", &r[i]) != 1) return 0;
    c[0] = 1;
    for (i = 1; i < n; i++) c[i] = (r[i] > r[i - 1]) ? c[i - 1] + 1 : 1;
    for (i = n - 2; i >= 0; i--) if (r[i] > r[i + 1] && c[i] <= c[i + 1]) c[i] = c[i + 1] + 1;
    long long total = 0;
    for (i = 0; i < n; i++) total += c[i];
    printf("%lld\n", total);
    free(r); free(c);
    return 0;
}