#include <stdio.h>

struct Emp {
    int id;
    char name[30];
    int hours;
    double rate;
    double pay;
};

int main(void) {
    FILE *in = fopen("employees.txt", "r");
    FILE *out;
    struct Emp a[100], t;
    int n, i, j;
    if (in == NULL) return 1;
    if (fscanf(in, "%d", &n) != 1) { fclose(in); return 1; }
    for (i = 0; i < n; i++) {
        if (fscanf(in, "%d %29s %d %lf", &a[i].id, a[i].name, &a[i].hours, &a[i].rate) != 4) { n = i; break; }
        if (a[i].hours <= 40) a[i].pay = a[i].hours * a[i].rate;
        else a[i].pay = 40 * a[i].rate + (a[i].hours - 40) * a[i].rate * 1.5;
    }
    fclose(in);
    for (i = 0; i < n - 1; i++)
        for (j = i + 1; j < n; j++)
            if (a[i].pay < a[j].pay || (a[i].pay == a[j].pay && a[i].id > a[j].id)) {
                t = a[i]; a[i] = a[j]; a[j] = t;
            }
    out = fopen("salary.txt", "w");
    if (out == NULL) return 1;
    for (i = 0; i < n; i++) {
        printf("%d %s %.2f\n", a[i].id, a[i].name, a[i].pay);
        fprintf(out, "%d %s %.2f\n", a[i].id, a[i].name, a[i].pay);
    }
    fclose(out);
    return 0;
}
