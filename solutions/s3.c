#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { char s[16]; } Num;
static int cmp(const void *a, const void *b) {
    const Num *x = (const Num *)a, *y = (const Num *)b;
    char ab[33], ba[33];
    strcpy(ab, x->s); strcat(ab, y->s);
    strcpy(ba, y->s); strcat(ba, x->s);
    return -strcmp(ab, ba);
}
int main(void) {
    int n, i;
    if (scanf("%d", &n) != 1 || n <= 0) return 0;
    Num *nums = (Num *)malloc(sizeof(Num) * n);
    if (nums == NULL) return 0;
    for (i = 0; i < n; i++) if (scanf("%15s", nums[i].s) != 1) return 0;
    qsort(nums, n, sizeof(Num), cmp);
    for (i = 0; i < n; i++) printf("%s", nums[i].s);
    printf("\n");
    free(nums);
    return 0;
}