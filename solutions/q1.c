#include <stdio.h>
#include <stdlib.h>

typedef struct { long long s, e; } Interval;
static int cmp(const void *a, const void *b) {
    const Interval *x = (const Interval *)a, *y = (const Interval *)b;
    if (x->e != y->e) return x->e < y->e ? -1 : 1;
    return x->s < y->s ? -1 : (x->s > y->s ? 1 : 0);
}
int main(void) {
    int n, i, count = 0;
    if (scanf("%d", &n) != 1 || n < 0) return 0;
    Interval *a = (Interval *)malloc(sizeof(Interval) * (n > 0 ? n : 1));
    if (a == NULL) return 0;
    for (i = 0; i < n; i++) if (scanf("%lld%lld", &a[i].s, &a[i].e) != 2) return 0;
    qsort(a, n, sizeof(Interval), cmp);
    long long lastEnd = -4000000000000000000LL;
    for (i = 0; i < n; i++) {
        if (a[i].s >= lastEnd) { count++; lastEnd = a[i].e; }
    }
    printf("%d\n", count);
    free(a);
    return 0;
}