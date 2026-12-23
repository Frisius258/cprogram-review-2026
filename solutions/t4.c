#include <stdio.h>

int main(void) {
    char s[205];
    long long dp[26] = {0};
    const long long MOD = 1000000007LL;
    int i, j;
    long long ans = 0;
    if (scanf("%204s", s) != 1) return 0;
    for (i = 0; s[i] != '\0'; i++) {
        int c = s[i] - 'a';
        if (c < 0 || c >= 26) continue;
        long long v = 1;
        for (j = 0; j < c; j++) v = (v + dp[j]) % MOD;
        dp[c] = v;
    }
    for (j = 0; j < 26; j++) ans = (ans + dp[j]) % MOD;
    printf("%lld\n", ans);
    return 0;
}