#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int L, R, i, j, count = 0;
    if (scanf("%d%d", &L, &R) != 2) return 0;
    unsigned char *prime = (unsigned char *)malloc((size_t)(R + 1));
    if (prime == NULL) return 0;
    for (i = 0; i <= R; i++) prime[i] = 1;
    if (R >= 0) prime[0] = 0;
    if (R >= 1) prime[1] = 0;
    for (i = 2; (long long)i * i <= R; i++)
        if (prime[i])
            for (j = i * i; j <= R; j += i) prime[j] = 0;
    for (i = L; i <= R; i++) if (i > 1 && !prime[i]) count++;
    printf("%d\n", count);
    free(prime);
    return 0;
}