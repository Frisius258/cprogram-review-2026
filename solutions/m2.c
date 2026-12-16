#include <stdio.h>

int main(void) {
    int m, n, i, j, a[10][10];
    if (scanf("%d%d", &m, &n) != 2) return 0;
    for (i = 0; i < m; i++)
        for (j = 0; j < n; j++)
            scanf("%d", &a[i][j]);

    for (j = 0; j < n; j++) {
        for (i = 0; i < m; i++) {
            if (i) putchar(' ');
            printf("%d", a[i][j]);
        }
        putchar('\n');
    }

    if (m == n) {
        int s1 = 0, s2 = 0;
        for (i = 0; i < m; i++) {
            s1 += a[i][i];
            s2 += a[i][m - 1 - i];
        }
        printf("diag1=%d diag2=%d\n", s1, s2);
    }
    return 0;
}
