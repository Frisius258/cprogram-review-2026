#include <stdio.h>
#include <stdlib.h>

typedef struct { int rating; int index; } Item;
static int cmp(const void *a, const void *b) {
    const Item *x = (const Item *)a, *y = (const Item *)b;
    if (x->rating != y->rating) return x->rating < y->rating ? -1 : 1;
    return x->index - y->index;
}
int main(void) {
    int n, i;
    if (scanf("%d", &n) != 1 || n <= 0) return 0;
    int *rating = (int *)malloc(sizeof(int) * n);
    long long *candy = (long long *)malloc(sizeof(long long) * n);
    Item *items = (Item *)malloc(sizeof(Item) * n);
    for (i = 0; i < n; i++) {
        if (scanf("%d", &rating[i]) != 1) return 0;
        items[i].rating = rating[i];
        items[i].index = i;
        candy[i] = 1;
    }
    qsort(items, n, sizeof(Item), cmp);
    for (i = 0; i < n; i++) {
        int v = items[i].index;
        int left = (v - 1 + n) % n;
        int right = (v + 1) % n;
        long long best = 1;
        if (rating[v] > rating[left] && candy[left] + 1 > best) best = candy[left] + 1;
        if (rating[v] > rating[right] && candy[right] + 1 > best) best = candy[right] + 1;
        candy[v] = best;
    }
    long long total = 0;
    for (i = 0; i < n; i++) total += candy[i];
    printf("%lld\n", total);
    free(rating); free(candy); free(items);
    return 0;
}