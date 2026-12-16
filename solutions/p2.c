#include <stdio.h>

int main(void) {
    int m, n, a[10][10], i, j;
    if (scanf("%d%d", &m, &n) != 2) return 0;
    for (i = 0; i < m; i++)
        for (j = 0; j < n; j++)
            scanf("%d", &a[i][j]);
    for (j = 0; j < n; j++) {
        for (i = m - 1; i >= 0; i--) {
            if (i != m - 1) putchar(' ');
            printf("%d", a[i][j]);
        }
        putchar('\n');
    }
    return 0;
}
