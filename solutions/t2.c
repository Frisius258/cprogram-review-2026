#include <stdio.h>
#include <stdlib.h>

static void swap(long long *h, int i, int j) {
    long long t = h[i];
    h[i] = h[j];
    h[j] = t;
}

static void siftUp(long long *h, int i) {
    while (i > 0) {
        int p = (i - 1) / 2;
        if (h[p] <= h[i]) break;
        swap(h, p, i);
        i = p;
    }
}

static void siftDown(long long *h, int n, int i) {
    for (;;) {
        int l = i * 2 + 1;
        int r = l + 1;
        int m = i;
        if (l < n && h[l] < h[m]) m = l;
        if (r < n && h[r] < h[m]) m = r;
        if (m == i) break;
        swap(h, i, m);
        i = m;
    }
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1 || n <= 0) return 0;
    long long *h = (long long *)malloc(sizeof(long long) * n);
    if (h == NULL) return 0;
    for (int i = 0; i < n; i++) {
        if (scanf("%lld", &h[i]) != 1) {
            free(h);
            return 0;
        }
    }
    for (int i = n / 2 - 1; i >= 0; i--) siftDown(h, n, i);
    long long total = 0;
    int size = n;
    while (size > 1) {
        long long a = h[0];
        h[0] = h[--size];
        if (size > 0) siftDown(h, size, 0);
        long long b = h[0];
        h[0] = h[--size];
        if (size > 0) siftDown(h, size, 0);
        long long c = a + b;
        total += c;
        h[size] = c;
        siftUp(h, size);
        size++;
    }
    printf("%lld\n", total);
    free(h);
    return 0;
}
