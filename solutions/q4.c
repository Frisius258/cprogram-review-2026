#include <stdio.h>

int main(void) {
    long long n, m, mod = 1000000007LL, ans = 0;
    if (scanf("%lld %lld", &n, &m) != 2) return 0;
    long long limit = n < m ? n : m;
    for (long long k = 1; k < limit; k++) {
        long long a = (k % mod) * ((n - k) % mod) % mod;
        ans = (ans + a * ((m - k) % mod)) % mod;
    }
    printf("%lld\n", ans);
    return 0;
}
