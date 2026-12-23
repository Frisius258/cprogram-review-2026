#include <stdio.h>

static double A, B, C, D, E;
static double roots[4];
static int rootCount = 0;

static double f(double x) {
    return (((A * x + B) * x + C) * x + D) * x + E;
}
static double dabs(double x) { return x < 0 ? -x : x; }
static void add_root(double x) {
    int i;
    for (i = 0; i < rootCount; i++)
        if (dabs(roots[i] - x) < 0.01) return;
    if (rootCount < 4) roots[rootCount++] = x;
}
int main(void) {
    double x;
    int i, j;
    if (scanf("%lf%lf%lf%lf%lf", &A, &B, &C, &D, &E) != 5) return 0;
    for (x = -100.0; x < 100.0; x += 0.5) {
        double fx = f(x), x2 = x + 0.5, fx2 = f(x2);
        if (dabs(fx) < 1e-9) add_root(x);
        if (dabs(fx2) < 1e-9) add_root(x2);
        if (fx * fx2 < 0.0) {
            double l = x, r = x2, m;
            for (i = 0; i < 100; i++) {
                m = (l + r) / 2.0;
                if (f(l) * f(m) <= 0.0) r = m;
                else l = m;
            }
            add_root((l + r) / 2.0);
        }
    }
    if (dabs(f(100.0)) < 1e-9) add_root(100.0);
    for (i = 0; i < rootCount; i++)
        for (j = i + 1; j < rootCount; j++)
            if (roots[i] > roots[j]) { double t = roots[i]; roots[i] = roots[j]; roots[j] = t; }
    for (i = 0; i < rootCount; i++) {
        double v = roots[i];
        if (dabs(v) < 0.005) v = 0.0;
        printf("%.2f\n", v);
    }
    return 0;
}