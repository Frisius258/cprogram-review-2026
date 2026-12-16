#include <stdio.h>
#include <string.h>

int main(void) {
    char s[201], old[21], new_s[21], res[2001];
    int i, o = 0, n, oldlen, newlen;
    if (scanf("%200s %20s %20s", s, old, new_s) != 3) return 0;
    oldlen = (int)strlen(old);
    newlen = (int)strlen(new_s);
    n = (int)strlen(s);
    for (i = 0; i < n;) {
        if (i + oldlen <= n && strncmp(s + i, old, oldlen) == 0) {
            strcpy(res + o, new_s);
            o += newlen;
            i += oldlen;
        } else {
            res[o++] = s[i++];
        }
    }
    res[o] = '\0';
    printf("%s\n", res);
    return 0;
}
