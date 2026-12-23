#include <stdio.h>
#include <stdlib.h>

typedef struct { long long l, r; } Seg;
static int cmp(const void *a, const void *b) {
    const Seg *x = (const Seg *)a, *y = (const Seg *)b;
    if (x->l != y->l) return x->l < y->l ? -1 : 1;
    return x->r > y->r ? -1 : (x->r < y->r ? 1 : 0);
}
int main(void) {
    long long L, R, cur;
    int n, i = 0, count = 0;
    if (scanf("%lld%lld", &L, &R) != 2) return 0;
    if (scanf("%d", &n) != 1 || n < 0) return 0;
    Seg *a = (Seg *)malloc(sizeof(Seg) * (n > 0 ? n : 1));
    if (a == NULL) return 0;
    for (i = 0; i < n; i++) if (scanf("%lld%lld", &a[i].l, &a[i].r) != 2) return 0;
    qsort(a, n, sizeof(Seg), cmp);
    cur = L; i = 0; count = 0;
    while (cur < R) {
        long long far = cur;
        while (i < n && a[i].l <= cur) {
            if (a[i].r > far) far = a[i].r;
            i++;
        }
        if (far == cur) { printf("-1\n"); free(a); return 0; }
        count++;
        cur = far;
    }
    printf("%d\n", count);
    free(a);
    return 0;
}