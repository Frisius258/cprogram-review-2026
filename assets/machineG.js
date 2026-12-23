/* 2026 Fall 极难机考挑战卷（G） */
(() => {
  window.EXAMS = window.EXAMS || {};
  window.EXAMS.machineSets = window.EXAMS.machineSets || [];
  window.EXAMS.machineSets.push({
  "id": "machineG",
  "label": "G",
  "title": "2026 Fall 极难机考挑战卷（G）",
  "subtitle": "5 道极难完整程序题 · 一元三次方程求根、分发糖果、玩具蛇、本质上升序列、子串分值",
  "minutes": 120,
  "total": 100,
  "confidence": "参考张四海班 2025 期末、2026 期中与题库的压轴题编制",
  "note": "极难挑战卷；所有题目使用标准输入输出，每题时间限制 1 秒。",
  "rules": [
    "使用 C 语言（C11），不得调用系统命令或网络。",
    "输出必须与题目要求完全一致；大小写、空格、换行与小数位均计入评分。",
    "每题时间限制 1 秒。",
    "判题只运行所提交的代码；不得提交具有破坏性的程序。"
  ],
  "problems": [
    {
      "id": "t1",
      "num": "T1",
      "title": "一元三次方程求根",
      "score": 20,
      "difficulty": "极难",
      "tags": [
        "函数",
        "二分",
        "浮点",
        "循环"
      ],
      "timeLimitMs": 1000,
      "testCount": 10,
      "blocks": [
        {
          "type": "p",
          "text": "给定一元三次方程 `a*x^3 + b*x^2 + c*x + d = 0`，其中 a、b、c、d 为整数，a ≠ 0。测试数据保证方程在区间 [-100, 100] 内有三个互不相同的实根，且任意两个相邻实根之差大于 1。"
        },
        {
          "type": "h3",
          "text": "输入格式"
        },
        {
          "type": "p",
          "text": "一行四个整数 a b c d。"
        },
        {
          "type": "h3",
          "text": "输出格式"
        },
        {
          "type": "p",
          "text": "按从小到大的顺序输出三个实根，每个实根占一行，保留两位小数。"
        },
        {
          "type": "h3",
          "text": "参考给分点"
        },
        {
          "type": "list",
          "ordered": false,
          "items": [
            "读入系数并实现多项式求值（4 分）",
            "在 [-100, 100] 检测变号区间（6 分）",
            "用二分法求根（6 分）",
            "去重、排序和精度控制（4 分）"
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
            "a ≠ 0，系数绝对值不超过 10^8",
            "保证三个实根互异、相邻间隔大于 1，且都在 [-100, 100] 内",
            "时间限制 1 秒"
          ]
        },
        {
          "type": "h3",
          "text": "提示"
        },
        {
          "type": "p",
          "text": "相邻根间隔大于 1，可以按步长 0.5 扫描；注意采样点恰好是根的情况。"
        }
      ],
      "samples": [
        {
          "input": "1 6 -31 -120\n",
          "output": "-8.00\n-3.00\n5.00",
          "note": "三个整数根"
        },
        {
          "input": "1 8 -28 -80\n",
          "output": "-10.00\n-2.00\n4.00",
          "note": "三个实根"
        },
        {
          "input": "1 2 -41 -42\n",
          "output": "-7.00\n-1.00\n6.00",
          "note": "一个负根、两个正根"
        }
      ],
      "reference": "用 double 计算三次多项式。以步长 0.5 从 -100 扫描到 100，检测相邻采样点是否变号；变号区间用二分法求根。把根去重、排序后按两位小数输出。",
      "referenceCode": "#include <stdio.h>\n\nstatic double A, B, C, D;\nstatic double roots[3];\nstatic int rootCount = 0;\nstatic double f(double x) { return ((A * x + B) * x + C) * x + D; }\nstatic double dabs(double x) { return x < 0 ? -x : x; }\nstatic void add_root(double x) {\n    int i;\n    for (i = 0; i < rootCount; i++) if (dabs(roots[i] - x) < 0.01) return;\n    if (rootCount < 3) roots[rootCount++] = x;\n}\nint main(void) {\n    double x;\n    int i, j;\n    if (scanf(\"%lf%lf%lf%lf\", &A, &B, &C, &D) != 4) return 0;\n    for (x = -100.0; x < 100.0; x += 0.5) {\n        double fx = f(x), x2 = x + 0.5, fx2 = f(x2);\n        if (dabs(fx) < 1e-9) add_root(x);\n        if (dabs(fx2) < 1e-9) add_root(x2);\n        if (fx * fx2 < 0.0) {\n            double l = x, r = x2, m;\n            for (i = 0; i < 100; i++) {\n                m = (l + r) / 2.0;\n                if (f(l) * f(m) <= 0.0) r = m;\n                else l = m;\n            }\n            add_root((l + r) / 2.0);\n        }\n    }\n    if (dabs(f(100.0)) < 1e-9) add_root(100.0);\n    for (i = 0; i < rootCount; i++)\n        for (j = i + 1; j < rootCount; j++)\n            if (roots[i] > roots[j]) { double t = roots[i]; roots[i] = roots[j]; roots[j] = t; }\n    for (i = 0; i < rootCount; i++) {\n        double v = roots[i];\n        if (dabs(v) < 0.005) v = 0.0;\n        printf(\"%.2f\\n\", v);\n    }\n    return 0;\n}",
      "starter": "#include <stdio.h>\n\nint main(void) {\n    /* 在此编写你的程序 */\n    return 0;\n}"
    },
    {
      "id": "t2",
      "num": "T2",
      "title": "分发糖果",
      "score": 20,
      "difficulty": "极难",
      "tags": [
        "数组",
        "贪心",
        "双向处理"
      ],
      "timeLimitMs": 1000,
      "testCount": 10,
      "blocks": [
        {
          "type": "p",
          "text": "n 个小朋友站成一排，第 i 个小朋友的评分为 r_i。每个小朋友至少分到 1 颗糖；相邻两个小朋友中，评分较高的必须比评分较低的得到更多糖。求最少需要多少颗糖。"
        },
        {
          "type": "h3",
          "text": "输入格式"
        },
        {
          "type": "p",
          "text": "第一行一个整数 n；第二行 n 个整数 r_1, r_2, ..., r_n。"
        },
        {
          "type": "h3",
          "text": "输出格式"
        },
        {
          "type": "p",
          "text": "输出一个整数，表示最少糖果总数。"
        },
        {
          "type": "h3",
          "text": "参考给分点"
        },
        {
          "type": "list",
          "ordered": false,
          "items": [
            "从左到右满足上升约束（6 分）",
            "从右到左修正下降约束（6 分）",
            "正确处理相等评分（4 分）",
            "总数与数据范围（4 分）"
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
            "0 ≤ r_i ≤ 10^9",
            "答案在 64 位有符号整数范围内",
            "时间限制 1 秒"
          ]
        },
        {
          "type": "h3",
          "text": "提示"
        },
        {
          "type": "p",
          "text": "先从左到右，若 r_i > r_{i-1} 则 c_i = c_{i-1} + 1，否则 c_i = 1；再从右到左修正下降的部分。"
        }
      ],
      "samples": [
        {
          "input": "3\n1 0 2\n",
          "output": "5",
          "note": "三个小朋友"
        },
        {
          "input": "3\n1 2 2\n",
          "output": "4",
          "note": "相邻评分相等"
        },
        {
          "input": "5\n1 2 3 4 5\n",
          "output": "15",
          "note": "递增序列"
        }
      ],
      "reference": "使用两遍扫描。第一遍从左到右保证上升段；第二遍从右到左，若 r_i > r_{i+1} 且当前糖果数不够，就把它提高到 c_{i+1}+1。最后求和。",
      "referenceCode": "#include <stdio.h>\n#include <stdlib.h>\n\nint main(void) {\n    int n, i;\n    if (scanf(\"%d\", &n) != 1 || n <= 0) return 0;\n    int *r = (int *)malloc(sizeof(int) * n);\n    long long *c = (long long *)malloc(sizeof(long long) * n);\n    if (r == NULL || c == NULL) return 0;\n    for (i = 0; i < n; i++) if (scanf(\"%d\", &r[i]) != 1) return 0;\n    c[0] = 1;\n    for (i = 1; i < n; i++) c[i] = (r[i] > r[i - 1]) ? c[i - 1] + 1 : 1;\n    for (i = n - 2; i >= 0; i--) if (r[i] > r[i + 1] && c[i] <= c[i + 1]) c[i] = c[i + 1] + 1;\n    long long total = 0;\n    for (i = 0; i < n; i++) total += c[i];\n    printf(\"%lld\\n\", total);\n    free(r); free(c);\n    return 0;\n}",
      "starter": "#include <stdio.h>\n\nint main(void) {\n    /* 在此编写你的程序 */\n    return 0;\n}"
    },
    {
      "id": "t3",
      "num": "T3",
      "title": "玩具蛇",
      "score": 20,
      "difficulty": "极难",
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
            "时间限制 1 秒"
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
      "num": "T4",
      "title": "本质上升序列",
      "score": 20,
      "difficulty": "极难",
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
            "时间限制 1 秒"
          ]
        },
        {
          "type": "h3",
          "text": "提示"
        },
        {
          "type": "p",
          "text": "令 dp[c] 表示以字符 c 结尾的本质不同递增子序列数。处理字符 c 时，新的 dp[c] = 1 + sum_{d<c} dp[d]。"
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
      "reference": "用 dp[26] 记录以每个字母结尾的本质不同递增子序列数量。每读到一个字符 c，就令 dp[c] = 1 + sum_{d<c} dp[d]；最后把所有 dp 相加。",
      "referenceCode": "#include <stdio.h>\n\nint main(void) {\n    char s[205];\n    long long dp[26] = {0};\n    const long long MOD = 1000000007LL;\n    int i, j;\n    long long ans = 0;\n    if (scanf(\"%204s\", s) != 1) return 0;\n    for (i = 0; s[i] != '\\0'; i++) {\n        int c = s[i] - 'a';\n        if (c < 0 || c >= 26) continue;\n        long long v = 1;\n        for (j = 0; j < c; j++) v = (v + dp[j]) % MOD;\n        dp[c] = v;\n    }\n    for (j = 0; j < 26; j++) ans = (ans + dp[j]) % MOD;\n    printf(\"%lld\\n\", ans);\n    return 0;\n}",
      "starter": "#include <stdio.h>\n\nint main(void) {\n    /* 在此编写你的程序 */\n    return 0;\n}"
    },
    {
      "id": "t5",
      "num": "T5",
      "title": "子串分值",
      "score": 20,
      "difficulty": "极难",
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
            "时间限制 1 秒"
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
    }
  ]
});
})();
