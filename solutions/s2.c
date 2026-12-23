#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    char id[20];
    char name[20];
    int total;
} Student;
static int cmp(const void *a, const void *b) {
    const Student *x = (const Student *)a, *y = (const Student *)b;
    if (x->total != y->total) return y->total - x->total;
    return strcmp(x->id, y->id);
}
int main(void) {
    int n, i;
    if (scanf("%d", &n) != 1 || n <= 0) return 0;
    Student *st = (Student *)malloc(sizeof(Student) * n);
    if (st == NULL) return 0;
    for (i = 0; i < n; i++) {
        int a, b, c;
        if (scanf("%19s%19s%d%d%d", st[i].id, st[i].name, &a, &b, &c) != 5) return 0;
        st[i].total = a + b + c;
    }
    qsort(st, n, sizeof(Student), cmp);
    for (i = 0; i < n; i++) printf("%s %s %d\n", st[i].id, st[i].name, st[i].total);
    free(st);
    return 0;
}