#include <stdio.h>

int main(void) {
    int m, n, a[10][10], i, j, k;
    if (scanf("%d%d", &m, &n) != 2) return 0;
    for (i = 0; i < m; i++)
        for (j = 0; j < n; j++)
            scanf("%d", &a[i][j]);
    for (i = 0; i < m; i++) {
        for (j = 0; j < n; j++) {
            int rowMin = 1, colMax = 1;
            for (k = 0; k < n; k++) if (a[i][k] < a[i][j]) rowMin = 0;
            for (k = 0; k < m; k++) if (a[k][j] > a[i][j]) colMax = 0;
            if (rowMin && colMax) {
                printf("row=%d col=%d value=%d\n", i + 1, j + 1, a[i][j]);
                return 0;
            }
        }
    }
    printf("none\n");
    return 0;
}
