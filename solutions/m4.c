#include <stdio.h>
#include <string.h>

struct Student {
    int id;
    char name[20];
    int total;
    double avg;
};

int main(void) {
    FILE *in = fopen("scores.txt", "r");
    FILE *out;
    struct Student a[100], t;
    int n, i, j, c, m, e;

    if (in == NULL) return 1;
    if (fscanf(in, "%d", &n) != 1) { fclose(in); return 1; }
    for (i = 0; i < n; i++) {
        if (fscanf(in, "%d %19s %d %d %d", &a[i].id, a[i].name, &c, &m, &e) != 5) {
            n = i;
            break;
        }
        a[i].total = c + m + e;
        a[i].avg = a[i].total / 3.0;
    }
    fclose(in);

    for (i = 0; i < n - 1; i++) {
        for (j = i + 1; j < n; j++) {
            if (a[i].total < a[j].total ||
                (a[i].total == a[j].total && a[i].id > a[j].id)) {
                t = a[i];
                a[i] = a[j];
                a[j] = t;
            }
        }
    }

    out = fopen("result.txt", "w");
    if (out == NULL) return 1;
    for (i = 0; i < n; i++) {
        printf("%d %s %d %.2f\n", a[i].id, a[i].name, a[i].total, a[i].avg);
        fprintf(out, "%d %s %d %.2f\n", a[i].id, a[i].name, a[i].total, a[i].avg);
    }
    fclose(out);
    return 0;
}
