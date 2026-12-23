#include <stdio.h>

int main(void) {
    int n;
    long long k, mod = 1000000007LL, ans = 0;
    if (scanf("%d", &n) != 1) return 0;
    for (k = 1; k < n; k++) {
        long long a = (k % mod) * ((n - k) % mod) % mod;
        ans = (ans + a * ((n - k) % mod)) % mod;
    }
    printf("%lld\n", ans);
    return 0;
}