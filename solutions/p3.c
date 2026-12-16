#include <stdio.h>
#include <string.h>

int main(void) {
    char a[101], b[101];
    int cnt[26] = {0}, i;
    if (scanf("%100s %100s", a, b) != 2) return 0;
    for (i = 0; a[i] != '\0'; i++) cnt[a[i] - 'a']++;
    for (i = 0; b[i] != '\0'; i++) cnt[b[i] - 'a']--;
    for (i = 0; i < 26; i++) {
        if (cnt[i] != 0) { printf("NO\n"); return 0; }
    }
    printf("YES\n");
    return 0;
}
