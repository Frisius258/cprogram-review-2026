/* 2026 Fall 机考预测卷（D） */
(() => {
  window.EXAMS = window.EXAMS || {};
  window.EXAMS.machineSets = window.EXAMS.machineSets || [];
  window.EXAMS.machineSets.push({
  "id": "machineD",
  "label": "D",
  "title": "2026 Fall 机考预测卷（D）",
  "subtitle": "5 道完整程序题 · 进阶难度 · 活动选择、环形分糖、外观数列、数正方形、阶乘约数",
  "minutes": 120,
  "total": 100,
  "confidence": "依据 2025-2026 机考与题库风格编制",
  "note": "以完整程序为主；所有题目使用标准输入输出，每题时间限制 1000ms。",
  "rules": [
    "使用 C 语言（C11），不得调用系统命令或网络。",
    "输出必须与题目要求完全一致；大小写、空格、换行与小数位均计入评分。",
    "每题时间限制 1000ms。",
    "判题只运行所提交的代码；不得提交具有破坏性的程序。"
  ],
  "problems": [
    {
      "id": "q1",
      "num": "D1",
      "title": "活动选择",
      "score": 20,
      "difficulty": "中等",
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
          "text": "给定 n 个活动的开始时间和结束时间。选择尽量多的活动，使得任意两个被选活动的时间区间不重叠；结束时间等于另一个开始时间时视为不重叠。"
        },
        {
          "type": "h3",
          "text": "输入格式"
        },
        {
          "type": "p",
          "text": "第一行一个整数 n；接下来 n 行，每行两个整数 $s_i$、$e_i$，表示第 i 个活动的开始和结束时间。"
        },
        {
          "type": "h3",
          "text": "输出格式"
        },
        {
          "type": "p",
          "text": "输出一个整数，表示最多能选择的活动数。"
        },
        {
          "type": "h3",
          "text": "参考给分点"
        },
        {
          "type": "list",
          "ordered": false,
          "items": [
            "按结束时间排序（6 分）",
            "正确维护已选最后一个活动的结束时间（7 分）",
            "处理时间相接与边界（4 分）",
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
            "$-10^9 ≤ s_i ≤ e_i ≤ 10^9$",
            "时间限制 1000ms"
          ]
        },
        {
          "type": "h3",
          "text": "提示"
        },
        {
          "type": "p",
          "text": "优先选择结束时间最早的活动，为后续活动留下最多时间。"
        }
      ],
      "samples": [
        {
          "input": "3\n1 3\n2 5\n4 6\n",
          "output": "2",
          "note": "三个活动"
        },
        {
          "input": "3\n1 2\n2 3\n3 4\n",
          "output": "3",
          "note": "时间相接"
        },
        {
          "input": "1\n1 10\n",
          "output": "1",
          "note": "单个活动"
        }
      ],
      "reference": "把所有活动按结束时间从早到晚排序，然后依次选择开始时间不早于当前已选活动结束时间的活动。",
      "referenceCode": "#include <stdio.h>\n#include <stdlib.h>\n\ntypedef struct { long long s, e; } Interval;\nstatic int cmp(const void *a, const void *b) {\n    const Interval *x = (const Interval *)a, *y = (const Interval *)b;\n    if (x->e != y->e) return x->e < y->e ? -1 : 1;\n    return x->s < y->s ? -1 : (x->s > y->s ? 1 : 0);\n}\nint main(void) {\n    int n, i, count = 0;\n    if (scanf(\"%d\", &n) != 1 || n < 0) return 0;\n    Interval *a = (Interval *)malloc(sizeof(Interval) * (n > 0 ? n : 1));\n    if (a == NULL) return 0;\n    for (i = 0; i < n; i++) if (scanf(\"%lld%lld\", &a[i].s, &a[i].e) != 2) return 0;\n    qsort(a, n, sizeof(Interval), cmp);\n    long long lastEnd = -4000000000000000000LL;\n    for (i = 0; i < n; i++) {\n        if (a[i].s >= lastEnd) { count++; lastEnd = a[i].e; }\n    }\n    printf(\"%d\\n\", count);\n    free(a);\n    return 0;\n}",
      "starter": "#include <stdio.h>\n\nint main(void) {\n    /* 在此编写你的程序 */\n    return 0;\n}"
    },
    {
      "id": "q2",
      "num": "D2",
      "title": "环形分糖",
      "score": 20,
      "difficulty": "困难",
      "tags": [
        "数组",
        "排序",
        "贪心",
        "环形"
      ],
      "timeLimitMs": 1000,
      "blocks": [
        {
          "type": "p",
          "text": "n 个小朋友围成一圈，第 i 个小朋友的评分为 $r_i$。每个小朋友至少分到 1 颗糖；若两个相邻小朋友评分不同，评分较高者必须比评分较低者得到更多糖；评分相同则没有额外要求。求最少需要多少颗糖。"
        },
        {
          "type": "h3",
          "text": "输入格式"
        },
        {
          "type": "p",
          "text": "第一行一个整数 n；第二行 n 个整数 $r_1, r_2, …, r_n$。"
        },
        {
          "type": "h3",
          "text": "输出格式"
        },
        {
          "type": "p",
          "text": "输出一个整数，表示最少需要的糖果总数。"
        },
        {
          "type": "h3",
          "text": "参考给分点"
        },
        {
          "type": "list",
          "ordered": false,
          "items": [
            "理解环形相邻约束（4 分）",
            "按评分递增处理并正确计算每个位置（8 分）",
            "正确处理评分相等与 n=1、n=2 等边界（4 分）",
            "正确处理总数与数据范围（4 分）"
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
            "$|r_i| ≤ 10^9$",
            "保证答案在 64 位有符号整数范围内",
            "时间限制 1000ms"
          ]
        },
        {
          "type": "h3",
          "text": "提示"
        },
        {
          "type": "p",
          "text": "按评分从小到大处理每个小朋友：它的糖果数只依赖评分更低的相邻者。评分相等时没有约束。"
        }
      ],
      "samples": [
        {
          "input": "5\n1 2 3 4 5\n",
          "output": "15",
          "note": "五个不同评分"
        },
        {
          "input": "5\n5 5 5 5 5\n",
          "output": "5",
          "note": "评分全部相等"
        },
        {
          "input": "5\n1 3 2 2 1\n",
          "output": "7",
          "note": "存在相等评分"
        }
      ],
      "reference": "把小朋友按评分从低到高排序。对每个小朋友，先令其糖果数为 1；若它比某个邻居评分高，则糖果数至少为邻居糖果数加 1。由于只依赖评分更低的邻居，按评分递增处理即可得到最少总数。",
      "referenceCode": "#include <stdio.h>\n#include <stdlib.h>\n\ntypedef struct { int rating; int index; } Item;\nstatic int cmp(const void *a, const void *b) {\n    const Item *x = (const Item *)a, *y = (const Item *)b;\n    if (x->rating != y->rating) return x->rating < y->rating ? -1 : 1;\n    return x->index - y->index;\n}\nint main(void) {\n    int n, i;\n    if (scanf(\"%d\", &n) != 1 || n <= 0) return 0;\n    int *rating = (int *)malloc(sizeof(int) * n);\n    long long *candy = (long long *)malloc(sizeof(long long) * n);\n    Item *items = (Item *)malloc(sizeof(Item) * n);\n    for (i = 0; i < n; i++) {\n        if (scanf(\"%d\", &rating[i]) != 1) return 0;\n        items[i].rating = rating[i];\n        items[i].index = i;\n        candy[i] = 1;\n    }\n    qsort(items, n, sizeof(Item), cmp);\n    for (i = 0; i < n; i++) {\n        int v = items[i].index;\n        int left = (v - 1 + n) % n;\n        int right = (v + 1) % n;\n        long long best = 1;\n        if (rating[v] > rating[left] && candy[left] + 1 > best) best = candy[left] + 1;\n        if (rating[v] > rating[right] && candy[right] + 1 > best) best = candy[right] + 1;\n        candy[v] = best;\n    }\n    long long total = 0;\n    for (i = 0; i < n; i++) total += candy[i];\n    printf(\"%lld\\n\", total);\n    free(rating); free(candy); free(items);\n    return 0;\n}",
      "starter": "#include <stdio.h>\n\nint main(void) {\n    /* 在此编写你的程序 */\n    return 0;\n}",
      "testCount": 10
    },
    {
      "id": "q3",
      "num": "D3",
      "title": "外观数列",
      "score": 20,
      "difficulty": "中等",
      "tags": [
        "字符串",
        "计数",
        "迭代"
      ],
      "timeLimitMs": 1000,
      "blocks": [
        {
          "type": "p",
          "text": "外观数列从 1 开始，每一项是上一项按连续相同数字分组后写成的“个数 + 数字”。例如：第 1 项为 1；第 2 项为 11（1 个 1）；第 3 项为 21（2 个 1）；第 4 项为 1211；第 5 项为 111221。"
        },
        {
          "type": "h3",
          "text": "输入格式"
        },
        {
          "type": "p",
          "text": "一个整数 n。"
        },
        {
          "type": "h3",
          "text": "输出格式"
        },
        {
          "type": "p",
          "text": "输出第 n 项。"
        },
        {
          "type": "h3",
          "text": "参考给分点"
        },
        {
          "type": "list",
          "ordered": false,
          "items": [
            "正确理解连续同数字分组的规则（5 分）",
            "生成下一项的计数与数字（6 分）",
            "正确迭代 n-1 轮并处理 n=1（5 分）",
            "输出格式正确（4 分）"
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
            "1 ≤ n ≤ 30",
            "时间限制 1000ms"
          ]
        },
        {
          "type": "h3",
          "text": "提示"
        },
        {
          "type": "p",
          "text": "用两个字符数组保存当前项和下一项；每轮从左到右扫描连续相同的数字。"
        }
      ],
      "samples": [
        {
          "input": "1\n",
          "output": "1",
          "note": "第 1 项"
        },
        {
          "input": "5\n",
          "output": "111221",
          "note": "第 5 项"
        },
        {
          "input": "10\n",
          "output": "13211311123113112211",
          "note": "第 10 项"
        }
      ],
      "reference": "用字符数组保存当前项。每一轮扫描连续相同的字符段，把“该段长度”和“该字符”写入下一项；重复 n-1 轮后输出当前项。",
      "referenceCode": "#include <stdio.h>\n#include <string.h>\n\nint main(void) {\n    int n, step, i, k;\n    char a[20000] = \"1\", b[20000];\n    if (scanf(\"%d\", &n) != 1) return 0;\n    for (step = 2; step <= n; step++) {\n        k = 0;\n        for (i = 0; a[i] != '\\0';) {\n            int j = i;\n            while (a[j] == a[i]) j++;\n            k += sprintf(b + k, \"%d%c\", j - i, a[i]);\n            i = j;\n        }\n        b[k] = '\\0';\n        strcpy(a, b);\n    }\n    printf(\"%s\\n\", a);\n    return 0;\n}",
      "starter": "#include <stdio.h>\n\nint main(void) {\n    /* 在此编写你的程序 */\n    return 0;\n}",
      "testCount": 10
    },
    {
      "id": "q4",
      "num": "D4",
      "title": "数正方形",
      "score": 20,
      "difficulty": "中等+",
      "tags": [
        "数学",
        "循环",
        "取模"
      ],
      "timeLimitMs": 1000,
      "blocks": [
        {
          "type": "p",
          "text": "在一个 N×M 的点阵上（每行有 M 个点，每列有 N 个点），取其中 4 个点恰好组成一个正方形的 4 个顶点，一共有多少种不同的取法？请输出答案对 1,000,000,007 取模的结果。"
        },
        {
          "type": "h3",
          "text": "输入格式"
        },
        {
          "type": "p",
          "text": "两个整数 N、M，分别表示点阵的行数和列数。"
        },
        {
          "type": "h3",
          "text": "输出格式"
        },
        {
          "type": "p",
          "text": "输出一个整数，表示取法数对 1,000,000,007 取模后的结果。"
        },
        {
          "type": "h3",
          "text": "参考给分点"
        },
        {
          "type": "list",
          "ordered": false,
          "items": [
            "推导或使用 N×M 点阵的计数公式（8 分）",
            "用循环计算并按模运算（6 分）",
            "正确处理大范围与边界（6 分）"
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
            "2 ≤ N, M ≤ 1,000,000",
            "时间限制 1000ms"
          ]
        },
        {
          "type": "h3",
          "text": "提示"
        },
        {
          "type": "p",
          "text": "总数为 $\\sum_{k=1}^{\\min(N,M)-1} k(N-k)(M-k)$；在循环中边乘边取模，避免溢出。"
        }
      ],
      "samples": [
        {
          "input": "2 3\n",
          "output": "2",
          "note": "2×3 点阵"
        },
        {
          "input": "3 3\n",
          "output": "6",
          "note": "3×3 点阵"
        },
        {
          "input": "3 4\n",
          "output": "10",
          "note": "3×4 点阵"
        }
      ],
      "reference": "所有正方形可按其在点阵中占据的跨度分类，总数为 $\\sum_{k=1}^{\\min(N,M)-1} k(N-k)(M-k)$。用 long long 循环计算，每一步都对 1,000,000,007 取模。",
      "referenceCode": "#include <stdio.h>\n\nint main(void) {\n    long long n, m, mod = 1000000007LL, ans = 0;\n    if (scanf(\"%lld %lld\", &n, &m) != 2) return 0;\n    long long limit = n < m ? n : m;\n    for (long long k = 1; k < limit; k++) {\n        long long a = (k % mod) * ((n - k) % mod) % mod;\n        ans = (ans + a * ((m - k) % mod)) % mod;\n    }\n    printf(\"%lld\\n\", ans);\n    return 0;\n}\n",
      "starter": "#include <stdio.h>\n\nint main(void) {\n    /* 在此编写你的程序 */\n    return 0;\n}",
      "testCount": 10
    },
    {
      "id": "q5",
      "num": "D5",
      "title": "阶乘约数",
      "score": 20,
      "difficulty": "困难",
      "tags": [
        "数论",
        "筛法",
        "阶乘"
      ],
      "timeLimitMs": 1000,
      "blocks": [
        {
          "type": "p",
          "text": "输入正整数 n，求 $n! = 1×2×⋯×n$ 的正约数个数，结果对 1,000,000,007 取模。"
        },
        {
          "type": "h3",
          "text": "输入格式"
        },
        {
          "type": "p",
          "text": "一个整数 n。"
        },
        {
          "type": "h3",
          "text": "输出格式"
        },
        {
          "type": "p",
          "text": "输出一个整数，表示 $n!$ 的正约数个数对 1,000,000,007 取模后的结果。"
        },
        {
          "type": "h3",
          "text": "参考给分点"
        },
        {
          "type": "list",
          "ordered": false,
          "items": [
            "筛出不超过 n 的素数（6 分）",
            "正确计算每个素数在 $n!$ 中的指数（8 分）",
            "按约数个数公式累乘并取模（6 分）"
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
            "1 ≤ n ≤ 1000",
            "时间限制 1000ms"
          ]
        },
        {
          "type": "h3",
          "text": "提示"
        },
        {
          "type": "p",
          "text": "若 $n! = ∏ p_i^{e_i}$，则约数个数为 $∏(e_i+1)$；其中 $e_i = ⌊n/p_i⌋ + ⌊n/p_i^2⌋ + ⋯$。"
        }
      ],
      "samples": [
        {
          "input": "1\n",
          "output": "1",
          "note": "1!"
        },
        {
          "input": "5\n",
          "output": "16",
          "note": "5!"
        },
        {
          "input": "10\n",
          "output": "270",
          "note": "10!"
        }
      ],
      "reference": "用筛法求出不超过 n 的素数；对每个素数 p，用勒让德公式计算它在 $n!$ 中的指数 $e$，然后把约数个数乘以 $(e+1)$，并对 1,000,000,007 取模。",
      "referenceCode": "#include <stdio.h>\n\nint main(void) {\n    int n, i, j;\n    int prime[100001];\n    long long ans = 1, mod = 1000000007LL;\n    if (scanf(\"%d\", &n) != 1) return 0;\n    for (i = 0; i <= n; i++) prime[i] = 1;\n    if (n >= 0) prime[0] = 0;\n    if (n >= 1) prime[1] = 0;\n    for (i = 2; i * i <= n; i++)\n        if (prime[i])\n            for (j = i * i; j <= n; j += i) prime[j] = 0;\n    for (i = 2; i <= n; i++) {\n        if (!prime[i]) continue;\n        int x = n;\n        long long e = 0;\n        while (x) { x /= i; e += x; }\n        ans = ans * ((e + 1) % mod) % mod;\n    }\n    printf(\"%lld\\n\", ans);\n    return 0;\n}",
      "starter": "#include <stdio.h>\n\nint main(void) {\n    /* 在此编写你的程序 */\n    return 0;\n}",
      "testCount": 10
    }
  ]
});
})();
