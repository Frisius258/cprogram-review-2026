#include <stdio.h>
#include <string.h>

static int used[4][4];
static int count = 0;
static const int dr[4] = {1, -1, 0, 0};
static const int dc[4] = {0, 0, 1, -1};
static void dfs(int r, int c, int step) {
    int k;
    if (step == 16) { count++; return; }
    for (k = 0; k < 4; k++) {
        int nr = r + dr[k], nc = c + dc[k];
        if (nr >= 0 && nr < 4 && nc >= 0 && nc < 4 && !used[nr][nc]) {
            used[nr][nc] = 1;
            dfs(nr, nc, step + 1);
            used[nr][nc] = 0;
        }
    }
}
int main(void) {
    int r, c;
    if (scanf("%d%d", &r, &c) != 2) return 0;
    if (r < 1 || r > 4 || c < 1 || c > 4) return 0;
    memset(used, 0, sizeof(used));
    used[r - 1][c - 1] = 1;
    dfs(r - 1, c - 1, 1);
    printf("%d\n", count);
    return 0;
}