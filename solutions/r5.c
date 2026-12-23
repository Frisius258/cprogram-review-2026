#include <stdio.h>

int main(void) {
    int n, m, i, j, k, count = 0;
    int a[100][100];
    int ansI[10000], ansJ[10000], ansV[10000];
    if (scanf("%d%d", &n, &m) != 2) return 0;
    for (i = 0; i < n; i++) for (j = 0; j < m; j++) if (scanf("%d", &a[i][j]) != 1) return 0;
    for (i = 0; i < n; i++) {
        for (j = 0; j < m; j++) {
            int rowMin = 1, colMax = 1;
            for (k = 0; k < m; k++) if (a[i][k] < a[i][j]) rowMin = 0;
            for (k = 0; k < n; k++) if (a[k][j] > a[i][j]) colMax = 0;
            if (rowMin && colMax) {
                ansI[count] = i; ansJ[count] = j; ansV[count] = a[i][j]; count++;
            }
        }
    }
    printf("%d\n", count);
    for (k = 0; k < count; k++) printf("%d %d %d\n", ansI[k] + 1, ansJ[k] + 1, ansV[k]);
    return 0;
}