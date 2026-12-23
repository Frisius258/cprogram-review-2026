#include <stdio.h>
#include <stdlib.h>

static int cmp_int(const void *a, const void *b) {
    int x = *(const int *)a, y = *(const int *)b;
    return (x > y) - (x < y);
}
int main(void) {
    int n, m, i = 0, j = 0;
    if (scanf("%d%d", &n, &m) != 2 || n < 0 || m < 0) return 0;
    int *g = (int *)malloc(sizeof(int) * (n > 0 ? n : 1));
    int *s = (int *)malloc(sizeof(int) * (m > 0 ? m : 1));
    if (g == NULL || s == NULL) return 0;
    for (i = 0; i < n; i++) if (scanf("%d", &g[i]) != 1) return 0;
    for (i = 0; i < m; i++) if (scanf("%d", &s[i]) != 1) return 0;
    qsort(g, n, sizeof(int), cmp_int);
    qsort(s, m, sizeof(int), cmp_int);
    i = 0; j = 0;
    while (i < n && j < m) {
        if (s[j] >= g[i]) { i++; j++; }
        else j++;
    }
    printf("%d\n", i);
    free(g); free(s);
    return 0;
}