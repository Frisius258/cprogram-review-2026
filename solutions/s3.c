#include <stdio.h>
#include <string.h>

int main(void) {
    char s[1005], st[1005];
    int k, top = 0, i, start = 0;
    if (scanf("%1000s", s) != 1) return 0;
    if (scanf("%d", &k) != 1 || k < 0) return 0;
    for (i = 0; s[i] != '\0'; i++) {
        while (k > 0 && top > 0 && st[top - 1] > s[i]) {
            top--;
            k--;
        }
        st[top++] = s[i];
    }
    while (k > 0 && top > 0) {
        top--;
        k--;
    }
    while (start < top && st[start] == '0') start++;
    if (start == top) {
        printf("0\n");
    } else {
        for (i = start; i < top; i++) putchar(st[i]);
        putchar('\n');
    }
    return 0;
}
