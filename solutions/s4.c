#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n, i, j;
    if (scanf("%d", &n) != 1 || n < 1) return 0;
    long long *phi = (long long *)malloc(sizeof(long long) * (n + 1));
    if (phi == NULL) return 0;
    for (i = 0; i <= n; i++) phi[i] = i;
    for (i = 2; i <= n; i++)
        if (phi[i] == i)
            for (j = i; j <= n; j += i) phi[j] -= phi[j] / i;
    long long ans = 0;
    for (i = 2; i <= n; i++) ans += phi[i];
    printf("%lld\n", ans);
    free(phi);
    return 0;
}