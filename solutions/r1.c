#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n, i;
    if (scanf("%d", &n) != 1 || n <= 0) return 0;
    int *a = (int *)malloc(sizeof(int) * n);
    if (a == NULL) return 0;
    for (i = 0; i < n; i++) if (scanf("%d", &a[i]) != 1) return 0;
    if (n == 1) { printf("0\n"); free(a); return 0; }
    int jumps = 0, curEnd = 0, farthest = 0;
    for (i = 0; i < n - 1; i++) {
        if (i + a[i] > farthest) farthest = i + a[i];
        if (i == curEnd) {
            jumps++;
            curEnd = farthest;
            if (curEnd >= n - 1) break;
            if (curEnd == i) break;
        }
    }
    if (curEnd >= n - 1) printf("%d\n", jumps);
    else printf("-1\n");
    free(a);
    return 0;
}