#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n, i;
    if (scanf("%d", &n) != 1 || n <= 0) return 0;
    long long *gas = (long long *)malloc(sizeof(long long) * n);
    long long *cost = (long long *)malloc(sizeof(long long) * n);
    if (gas == NULL || cost == NULL) return 0;
    for (i = 0; i < n; i++) if (scanf("%lld", &gas[i]) != 1) return 0;
    for (i = 0; i < n; i++) if (scanf("%lld", &cost[i]) != 1) return 0;
    long long total = 0, tank = 0;
    int start = 0;
    for (i = 0; i < n; i++) {
        total += gas[i] - cost[i];
        tank += gas[i] - cost[i];
        if (tank < 0) { start = i + 1; tank = 0; }
    }
    if (total < 0) printf("-1\n");
    else printf("%d\n", start % n);
    free(gas); free(cost);
    return 0;
}