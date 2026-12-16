#include <stdio.h>
#include <string.h>

struct Sale {
    char name[30];
    int qty;
    double price;
    double total;
};

int main(void) {
    FILE *in = fopen("sales.txt", "r");
    FILE *out;
    struct Sale a[100], t;
    int n, i, j;
    if (in == NULL) return 1;
    if (fscanf(in, "%d", &n) != 1) { fclose(in); return 1; }
    for (i = 0; i < n; i++) {
        if (fscanf(in, "%29s %d %lf", a[i].name, &a[i].qty, &a[i].price) != 3) { n = i; break; }
        a[i].total = a[i].qty * a[i].price;
    }
    fclose(in);
    for (i = 0; i < n - 1; i++)
        for (j = i + 1; j < n; j++)
            if (a[i].total < a[j].total || (a[i].total == a[j].total && strcmp(a[i].name, a[j].name) > 0)) {
                t = a[i]; a[i] = a[j]; a[j] = t;
            }
    out = fopen("report.txt", "w");
    if (out == NULL) return 1;
    for (i = 0; i < n; i++) {
        printf("%s %.2f\n", a[i].name, a[i].total);
        fprintf(out, "%s %.2f\n", a[i].name, a[i].total);
    }
    fclose(out);
    return 0;
}
