#include <stdio.h>

int main(void) {
    int n, i, j;
    int prime[100001];
    long long ans = 1, mod = 1000000007LL;
    if (scanf("%d", &n) != 1) return 0;
    for (i = 0; i <= n; i++) prime[i] = 1;
    if (n >= 0) prime[0] = 0;
    if (n >= 1) prime[1] = 0;
    for (i = 2; i * i <= n; i++)
        if (prime[i])
            for (j = i * i; j <= n; j += i) prime[j] = 0;
    for (i = 2; i <= n; i++) {
        if (!prime[i]) continue;
        int x = n;
        long long e = 0;
        while (x) { x /= i; e += x; }
        ans = ans * ((e + 1) % mod) % mod;
    }
    printf("%lld\n", ans);
    return 0;
}