#include <stdio.h>

int main(void) {
    double x, y;
    if (scanf("%lf", &x) != 1) return 0;
    if (x >= 0.0 && x < 5.0) y = -x + 2.5;
    else if (x >= 5.0 && x < 10.0) y = 2.0 - 1.5 * (x - 3.0) * (x - 3.0);
    else y = x / 2.0 - 1.5;
    printf("%.3f\n", y);
    return 0;
}