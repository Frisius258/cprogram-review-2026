#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    char id[20];
    char name[20];
    int total;
} Student;

int main(void) {
    int n, i, j;
    if (scanf("%d", &n) != 1 || n <= 0) return 0;
    Student *st = (Student *)malloc(sizeof(Student) * n);
    if (st == NULL) return 0;
    for (i = 0; i < n; i++) {
        int a, b, c;
        if (scanf("%19s%19s%d%d%d", st[i].id, st[i].name, &a, &b, &c) != 5) return 0;
        st[i].total = a + b + c;
    }
    for (i = 0; i < n - 1; i++) {
        for (j = 0; j < n - 1 - i; j++) {
            if (st[j].total < st[j + 1].total ||
                (st[j].total == st[j + 1].total && strcmp(st[j].id, st[j + 1].id) > 0)) {
                Student tmp = st[j];
                st[j] = st[j + 1];
                st[j + 1] = tmp;
            }
        }
    }
    for (i = 0; i < n; i++) printf("%s %s %d\n", st[i].id, st[i].name, st[i].total);
    free(st);
    return 0;
}
