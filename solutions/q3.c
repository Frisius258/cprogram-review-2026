#include <stdio.h>
#include <string.h>

int main(void) {
    int n, step, i, k;
    char a[20000] = "1", b[20000];
    if (scanf("%d", &n) != 1) return 0;
    for (step = 2; step <= n; step++) {
        k = 0;
        for (i = 0; a[i] != '\0';) {
            int j = i;
            while (a[j] == a[i]) j++;
            k += sprintf(b + k, "%d%c", j - i, a[i]);
            i = j;
        }
        b[k] = '\0';
        strcpy(a, b);
    }
    printf("%s\n", a);
    return 0;
}