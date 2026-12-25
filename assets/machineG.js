/* 2026 Fall 机考预测卷（G） */
(() => {
  window.EXAMS = window.EXAMS || {};
  window.EXAMS.machineSets = window.EXAMS.machineSets || [];
  window.EXAMS.machineSets.push({
  "id": "machineG",
  "label": "G",
  "title": "2026 Fall 机考预测卷（G）",
  "subtitle": "5 道完整程序题 · 按难度递增 · 子串分值、区间覆盖、合并果子、玩具蛇、本质上升序列",
  "minutes": 120,
  "total": 100,
  "confidence": "参考 2025–2026 机考与题库风格编制",
  "note": "5 道完整程序题；所有题目使用标准输入输出，每题时间限制 1000ms。",
  "rules": [
    "使用 C 语言（C11），不得调用系统命令或网络。",
    "输出必须与题目要求完全一致；大小写、空格、换行与小数位均计入评分。",
    "每题时间限制 1000ms。",
    "判题只运行所提交的代码；不得提交具有破坏性的程序。"
  ],
  "problems": [
    {
      "id": "t5",
      "num": "G1",
      "title": "子串分值",
      "score": 20,
      "difficulty": "中等",
      "tags": [
        "字符串",
        "枚举",
        "计数"
      ],
      "timeLimitMs": 1000,
      "testCount": 10,
      "blocks": [
        {
          "type": "p",
          "text": "给定一个小写字母字符串 s。对于 s 的一个子串，其分值为该子串中恰好出现一次的字符个数。求 s 所有子串的分值之和。"
        },
        {
          "type": "h3",
          "text": "输入格式"
        },
        {
          "type": "p",
          "text": "一个只含小写字母的字符串 s。"
        },
        {
          "type": "h3",
          "text": "输出格式"
        },
        {
          "type": "p",
          "text": "输出一个整数，表示所有子串的分值之和。"
        },
        {
          "type": "h3",
          "text": "参考给分点"
        },
        {
          "type": "list",
          "ordered": false,
          "items": [
            "理解子串分值的定义（4 分）",
            "正确枚举所有子串（6 分）",
            "维护恰好出现一次的字符个数（6 分）",
            "正确处理重复字符与数据范围（4 分）"
          ]
        },
        {
          "type": "h3",
          "text": "数据范围"
        },
        {
          "type": "list",
          "ordered": false,
          "items": [
            "1 ≤ |s| ≤ 2000",
            "时间限制 1000ms"
          ]
        },
        {
          "type": "h3",
          "text": "提示"
        },
        {
          "type": "p",
          "text": "固定左端点，让右端点从左向右扩展，同时维护每个字符的出现次数和“恰好出现一次”的字符个数。"
        }
      ],
      "samples": [
        {
          "input": "a\n",
          "output": "1",
          "note": "单个字符"
        },
        {
          "input": "ab\n",
          "output": "4",
          "note": "ab"
        },
        {
          "input": "aba\n",
          "output": "8",
          "note": "aba"
        }
      ],
      "reference": "枚举左端点，右端点依次扩张并统计每个字符次数；维护恰好出现一次的字符数，把它累加到总分。",
      "referenceCode": "#include <stdio.h>\n\nint main(void) {\n    char s[2005];\n    int n, l, r;\n    long long total = 0;\n    if (scanf(\"%2004s\", s) != 1) return 0;\n    for (n = 0; s[n] != '\\0'; n++) { }\n    for (l = 0; l < n; l++) {\n        int cnt[26] = {0};\n        int single = 0;\n        for (r = l; r < n; r++) {\n            int c = s[r] - 'a';\n            if (cnt[c] == 0) single++;\n            else if (cnt[c] == 1) single--;\n            cnt[c]++;\n            total += single;\n        }\n    }\n    printf(\"%lld\\n\", total);\n    return 0;\n}",
      "starter": "#include <stdio.h>\n\nint main(void) {\n    /* 在此编写你的程序 */\n    return 0;\n}"
    },
    {
      "id": "t1",
      "num": "G2",
      "title": "区间覆盖",
      "score": 20,
      "difficulty": "中等+",
      "tags": [
        "贪心",
        "区间",
        "排序"
      ],
      "timeLimitMs": 1000,
      "testCount": 10,
      "blocks": [
        {
          "type": "p",
          "text": "数轴上有 n 个闭区间 $[l_i, r_i]$，以及一个目标区间 $[L, R]$。选出尽可能少的区间，使这些区间的并集完全覆盖 $[L, R]$。如果无法覆盖，输出 -1。"
        },
        {
          "type": "h3",
          "text": "输入格式"
        },
        {
          "type": "p",
          "text": "第一行两个整数 L、R；第二行一个整数 n；接下来 n 行，每行两个整数 $l_i$、$r_i$。"
        },
        {
          "type": "h3",
          "text": "输出格式"
        },
        {
          "type": "p",
          "text": "输出最少的区间数；无法覆盖时输出 -1。"
        },
        {
          "type": "h3",
          "text": "参考给分点"
        },
        {
          "type": "list",
          "ordered": false,
          "items": [
            "按左端点排序（5 分）",
            "维护当前覆盖右端点与最远可达位置（8 分）",
            "正确判断无法覆盖（4 分）",
            "输出（3 分）"
          ]
        },
        {
          "type": "h3",
          "text": "数据范围"
        },
        {
          "type": "list",
          "ordered": false,
          "items": [
            "1 ≤ n ≤ 100000",
            "$-10^9 ≤ L ≤ R ≤ 10^9$",
            "$-10^9 ≤ l_i ≤ r_i ≤ 10^9$",
            "时间限制 1000ms"
          ]
        },
        {
          "type": "h3",
          "text": "提示"
        },
        {
          "type": "p",
          "text": "按左端点排序；在已覆盖到当前位置的前提下，选择右端点延伸得最远的区间。"
        }
      ],
      "samples": [
        {
          "input": "1 5\n3\n1 2\n2 4\n3 5\n",
          "output": "3",
          "note": "覆盖成功"
        },
        {
          "input": "1 4\n2\n1 2\n2 4\n",
          "output": "2",
          "note": "恰好两层"
        },
        {
          "input": "1 5\n2\n1 2\n3 5\n",
          "output": "-1",
          "note": "存在空隙"
        }
      ],
      "reference": "将区间按左端点排序，维护当前已覆盖到的最右位置。每一步在所有左端点不超过当前位置的区间中选右端点最远的，若无法继续向右延伸则输出 -1。",
      "referenceCode": "#include <stdio.h>\n#include <stdlib.h>\n\ntypedef struct { long long l, r; } Seg;\nstatic int cmp(const void *a, const void *b) {\n    const Seg *x = (const Seg *)a, *y = (const Seg *)b;\n    if (x->l != y->l) return x->l < y->l ? -1 : 1;\n    return x->r > y->r ? -1 : (x->r < y->r ? 1 : 0);\n}\nint main(void) {\n    long long L, R, cur;\n    int n, i = 0, count = 0;\n    if (scanf(\"%lld%lld\", &L, &R) != 2) return 0;\n    if (scanf(\"%d\", &n) != 1 || n < 0) return 0;\n    Seg *a = (Seg *)malloc(sizeof(Seg) * (n > 0 ? n : 1));\n    if (a == NULL) return 0;\n    for (i = 0; i < n; i++) if (scanf(\"%lld%lld\", &a[i].l, &a[i].r) != 2) return 0;\n    qsort(a, n, sizeof(Seg), cmp);\n    cur = L; i = 0; count = 0;\n    while (cur < R) {\n        long long far = cur;\n        while (i < n && a[i].l <= cur) {\n            if (a[i].r > far) far = a[i].r;\n            i++;\n        }\n        if (far == cur) { printf(\"-1\\n\"); free(a); return 0; }\n        count++;\n        cur = far;\n    }\n    printf(\"%d\\n\", count);\n    free(a);\n    return 0;\n}",
      "starter": "#include <stdio.h>\n\nint main(void) {\n    /* 在此编写你的程序 */\n    return 0;\n}"
    },
    {
      "id": "t2",
      "num": "G3",
      "title": "合并果子",
      "score": 20,
      "difficulty": "困难",
      "tags": [
        "贪心",
        "堆",
        "优先队列"
      ],
      "timeLimitMs": 1000,
      "testCount": 10,
      "blocks": [
        {
          "type": "p",
          "text": "有 n 堆果子，第 i 堆有 $a_i$ 个果子。每次可以选择两堆合并，消耗的体力为两堆果子数之和；合并后的新堆放回原处。求把所有果子合并成一堆所需的最小总体力。"
        },
        {
          "type": "h3",
          "text": "输入格式"
        },
        {
          "type": "p",
          "text": "第一行一个整数 n；第二行 n 个整数 $a_1, a_2, …, a_n$。"
        },
        {
          "type": "h3",
          "text": "输出格式"
        },
        {
          "type": "p",
          "text": "输出一个整数，表示最小总体力。"
        },
        {
          "type": "h3",
          "text": "参考给分点"
        },
        {
          "type": "list",
          "ordered": false,
          "items": [
            "理解每次合并的代价并发现贪心策略（4 分）",
            "使用最小堆维护当前所有堆（6 分）",
            "合并后把新堆放回堆中（5 分）",
            "处理 n=1、相同重量与 64 位答案（5 分）"
          ]
        },
        {
          "type": "h3",
          "text": "数据范围"
        },
        {
          "type": "list",
          "ordered": false,
          "items": [
            "1 ≤ n ≤ 100000",
            "$1 ≤ a_i ≤ 10^9$",
            "答案在 64 位有符号整数范围内",
            "时间限制 1000ms"
          ]
        },
        {
          "type": "h3",
          "text": "提示"
        },
        {
          "type": "p",
          "text": "每次合并当前最小的两堆，最终总体力最小；可用数组模拟最小堆。"
        }
      ],
      "samples": [
        {
          "input": "3\n1 2 3\n",
          "output": "9",
          "note": "三堆合并"
        },
        {
          "input": "4\n1 2 3 4\n",
          "output": "19",
          "note": "四堆合并"
        },
        {
          "input": "1\n7\n",
          "output": "0",
          "note": "无需合并"
        }
      ],
      "reference": "用最小堆维护当前所有堆的果子数：每次取出最小的两堆合并，累加合并代价，再把新堆放回堆中。n=1 时没有合并，答案为 0。",
      "referenceCode": "#include <stdio.h>\n#include <stdlib.h>\n\nstatic void swap(long long *h, int i, int j) {\n    long long t = h[i];\n    h[i] = h[j];\n    h[j] = t;\n}\n\nstatic void siftUp(long long *h, int i) {\n    while (i > 0) {\n        int p = (i - 1) / 2;\n        if (h[p] <= h[i]) break;\n        swap(h, p, i);\n        i = p;\n    }\n}\n\nstatic void siftDown(long long *h, int n, int i) {\n    for (;;) {\n        int l = i * 2 + 1;\n        int r = l + 1;\n        int m = i;\n        if (l < n && h[l] < h[m]) m = l;\n        if (r < n && h[r] < h[m]) m = r;\n        if (m == i) break;\n        swap(h, i, m);\n        i = m;\n    }\n}\n\nint main(void) {\n    int n;\n    if (scanf(\"%d\", &n) != 1 || n <= 0) return 0;\n    long long *h = (long long *)malloc(sizeof(long long) * n);\n    if (h == NULL) return 0;\n    for (int i = 0; i < n; i++) {\n        if (scanf(\"%lld\", &h[i]) != 1) {\n            free(h);\n            return 0;\n        }\n    }\n    for (int i = n / 2 - 1; i >= 0; i--) siftDown(h, n, i);\n    long long total = 0;\n    int size = n;\n    while (size > 1) {\n        long long a = h[0];\n        h[0] = h[--size];\n        if (size > 0) siftDown(h, size, 0);\n        long long b = h[0];\n        h[0] = h[--size];\n        if (size > 0) siftDown(h, size, 0);\n        long long c = a + b;\n        total += c;\n        h[size] = c;\n        siftUp(h, size);\n        size++;\n    }\n    printf(\"%lld\\n\", total);\n    free(h);\n    return 0;\n}\n",
      "starter": "#include <stdio.h>\n\nint main(void) {\n    /* 在此编写你的程序 */\n    return 0;\n}"
    },
    {
      "id": "t3",
      "num": "G4",
      "title": "玩具蛇",
      "score": 20,
      "difficulty": "困难+",
      "tags": [
        "递归",
        "搜索",
        "回溯"
      ],
      "timeLimitMs": 1000,
      "testCount": 10,
      "blocks": [
        {
          "type": "p",
          "text": "有一个 4×4 的盒子，共 16 个格子。小蓝有一条由 16 节组成的玩具蛇，每节上标着数字 1 至 16，相邻的两节必须放在上下左右相邻的两个格子里。现在要求把整条蛇恰好放入盒子，并且数字 1 节放在给定起点。求不同的放置方案数。如果两个方案中某一节所在的格子不同，就认为是不同的方案。"
        },
        {
          "type": "h3",
          "text": "输入格式"
        },
        {
          "type": "p",
          "text": "两个整数 r 和 c，表示数字 1 所在的格子（行、列均从 1 开始）。"
        },
        {
          "type": "h3",
          "text": "输出格式"
        },
        {
          "type": "p",
          "text": "输出一个整数，表示从该起点出发的合法方案数。"
        },
        {
          "type": "h3",
          "text": "参考给分点"
        },
        {
          "type": "list",
          "ordered": false,
          "items": [
            "正确理解题目与棋盘（4 分）",
            "正确判断相邻格与边界（6 分）",
            "使用回溯搜索所有合法路径（6 分）",
            "正确计数并处理起点（4 分）"
          ]
        },
        {
          "type": "h3",
          "text": "数据范围"
        },
        {
          "type": "list",
          "ordered": false,
          "items": [
            "1 ≤ r, c ≤ 4",
            "时间限制 1000ms"
          ]
        },
        {
          "type": "h3",
          "text": "提示"
        },
        {
          "type": "p",
          "text": "从给定起点开始，每次走到一个未访问的相邻格子；走满 16 格则方案数加 1，然后撤销访问。"
        }
      ],
      "samples": [
        {
          "input": "1 1\n",
          "output": "52",
          "note": "起点 (1, 1)"
        },
        {
          "input": "1 2\n",
          "output": "25",
          "note": "起点 (1, 2)"
        },
        {
          "input": "2 2\n",
          "output": "36",
          "note": "起点 (2, 2)"
        }
      ],
      "reference": "使用深度优先搜索和回溯。从起点开始标记已访问，枚举上下左右四个相邻格子；当路径长度达到 16 时计数加 1，回溯时取消标记。",
      "referenceCode": "#include <stdio.h>\n#include <string.h>\n\nstatic int used[4][4];\nstatic int count = 0;\nstatic const int dr[4] = {1, -1, 0, 0};\nstatic const int dc[4] = {0, 0, 1, -1};\nstatic void dfs(int r, int c, int step) {\n    int k;\n    if (step == 16) { count++; return; }\n    for (k = 0; k < 4; k++) {\n        int nr = r + dr[k], nc = c + dc[k];\n        if (nr >= 0 && nr < 4 && nc >= 0 && nc < 4 && !used[nr][nc]) {\n            used[nr][nc] = 1;\n            dfs(nr, nc, step + 1);\n            used[nr][nc] = 0;\n        }\n    }\n}\nint main(void) {\n    int r, c;\n    if (scanf(\"%d%d\", &r, &c) != 2) return 0;\n    if (r < 1 || r > 4 || c < 1 || c > 4) return 0;\n    memset(used, 0, sizeof(used));\n    used[r - 1][c - 1] = 1;\n    dfs(r - 1, c - 1, 1);\n    printf(\"%d\\n\", count);\n    return 0;\n}",
      "starter": "#include <stdio.h>\n\nint main(void) {\n    /* 在此编写你的程序 */\n    return 0;\n}"
    },
    {
      "id": "t4",
      "num": "G5",
      "title": "本质上升序列",
      "score": 20,
      "difficulty": "困难+",
      "tags": [
        "DP",
        "子序列",
        "去重"
      ],
      "timeLimitMs": 1000,
      "testCount": 10,
      "blocks": [
        {
          "type": "p",
          "text": "给定一个小写字母字符串 s。若从中取出若干个字符，保持它们在原串中的顺序，且字符严格递增，则得到一个单调递增子序列。若两个子序列的字符序列相同，则认为它们本质相同。求 s 的本质不同的单调递增子序列个数，结果对 1,000,000,007 取模。"
        },
        {
          "type": "h3",
          "text": "输入格式"
        },
        {
          "type": "p",
          "text": "一个只含小写字母的字符串 s。"
        },
        {
          "type": "h3",
          "text": "输出格式"
        },
        {
          "type": "p",
          "text": "输出本质不同的单调递增子序列个数对 1,000,000,007 取模的结果。"
        },
        {
          "type": "h3",
          "text": "参考给分点"
        },
        {
          "type": "list",
          "ordered": false,
          "items": [
            "理解“本质不同”的含义（4 分）",
            "设计按结束字符计数的状态（8 分）",
            "正确处理重复字符并取模（5 分）",
            "输出结果（3 分）"
          ]
        },
        {
          "type": "h3",
          "text": "数据范围"
        },
        {
          "type": "list",
          "ordered": false,
          "items": [
            "1 ≤ |s| ≤ 200",
            "时间限制 1000ms"
          ]
        },
        {
          "type": "h3",
          "text": "提示"
        },
        {
          "type": "p",
          "text": "令 $dp[c]$ 表示以字符 $c$ 结尾的本质不同递增子序列数。处理字符 $c$ 时，新的 $dp[c] = 1 + ∑_{d<c} dp[d]$。"
        }
      ],
      "samples": [
        {
          "input": "abc\n",
          "output": "7",
          "note": "abc"
        },
        {
          "input": "aba\n",
          "output": "3",
          "note": "aba"
        },
        {
          "input": "aaa\n",
          "output": "1",
          "note": "aaa"
        }
      ],
      "reference": "用 $dp[26]$ 记录以每个字母结尾的本质不同递增子序列数量。每读到一个字符 $c$，就令 $dp[c] = 1 + ∑_{d<c} dp[d]$；最后把所有 $dp$ 相加。",
      "referenceCode": "#include <stdio.h>\n\nint main(void) {\n    char s[205];\n    long long dp[26] = {0};\n    const long long MOD = 1000000007LL;\n    int i, j;\n    long long ans = 0;\n    if (scanf(\"%204s\", s) != 1) return 0;\n    for (i = 0; s[i] != '\\0'; i++) {\n        int c = s[i] - 'a';\n        if (c < 0 || c >= 26) continue;\n        long long v = 1;\n        for (j = 0; j < c; j++) v = (v + dp[j]) % MOD;\n        dp[c] = v;\n    }\n    for (j = 0; j < 26; j++) ans = (ans + dp[j]) % MOD;\n    printf(\"%lld\\n\", ans);\n    return 0;\n}",
      "starter": "#include <stdio.h>\n\nint main(void) {\n    /* 在此编写你的程序 */\n    return 0;\n}"
    }
  ]
});
})();
