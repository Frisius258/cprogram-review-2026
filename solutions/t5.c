#include <stdio.h>

int main(void) {
    char s[2005];
    int n, l, r;
    long long total = 0;
    if (scanf("%2004s", s) != 1) return 0;
    for (n = 0; s[n] != '\0'; n++) { }
    for (l = 0; l < n; l++) {
        int cnt[26] = {0};
        int single = 0;
        for (r = l; r < n; r++) {
            int c = s[r] - 'a';
            if (cnt[c] == 0) single++;
            else if (cnt[c] == 1) single--;
            cnt[c]++;
            total += single;
        }
    }
    printf("%lld\n", total);
    return 0;
}