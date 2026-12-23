#include <stdio.h>

int main(void) {
    int n, step, i, k;
    static char a[1 << 20], b[1 << 20];
    if (scanf("%d", &n) != 1 || n < 1 || n > 20) return 0;
    a[0] = '0'; a[1] = '\0';
    for (step = 2; step <= n; step++) {
        k = 0;
        for (i = 0; a[i] != '\0'; i++) {
            if (a[i] == '0') { b[k++] = '0'; b[k++] = '1'; }
            else { b[k++] = '1'; b[k++] = '0'; }
        }
        b[k] = '\0';
        for (i = 0; i <= k; i++) a[i] = b[i];
    }
    printf("%s\n", a);
    return 0;
}