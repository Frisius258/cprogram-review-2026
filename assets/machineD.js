/* 2026 Fall 机考预测卷（D）：进阶难度 */
(() => {
  window.EXAMS = window.EXAMS || {};
  window.EXAMS.machineSets = window.EXAMS.machineSets || [];
  window.EXAMS.machineSets.push({
  "id": "machineD",
  "label": "D",
  "title": "2026 Fall 机考预测卷（D）",
  "subtitle": "5 道完整程序题 · 进阶难度 · 四次方程求根、环形分糖、外观数列、数正方形、阶乘约数",
  "minutes": 120,
  "total": 100,
  "confidence": "依据张四海班 2025-2026 机考与题库风格编制",
  "note": "以完整程序为主；所有题目使用标准输入输出，每题时间限制 1 秒。",
  "rules": [
    "使用 C 语言（C11），不得调用系统命令或网络。",
    "输出必须与题目要求完全一致；大小写、空格、换行与小数位均计入评分。",
    "每题时间限制 1 秒。",
    "判题只运行所提交的代码；不得提交具有破坏性的程序。"
  ],
  "problems": [
    {
      "id": "q1",
      "num": "D1",
      "title": "四次方程求根",
      "score": 20,
      "difficulty": "困难",
      "tags": [
        "函数",
        "循环",
        "二分",
        "浮点"
      ],
      "timeLimitMs": 1000,
      "blocks": [
        {
          "type": "p",
          "text": "给定一元四次方程 `a*x^4 + b*x^3 + c*x^2 + d*x + e = 0`，其中 a、b、c、d、e 为整数且 a ≠ 0。测试数据保证方程在区间 [-100, 100] 内有四个互不相同的实根，且任意两个相邻实根之差大于 1。"
        },
        {
          "type": "h3",
          "text": "输入格式"
        },
        {
          "type": "p",
          "text": "一行五个整数 a b c d e。"
        },
        {
          "type": "h3",
          "text": "输出格式"
        },
        {
          "type": "p",
          "text": "按从小到大的顺序输出四个实根，每个实根占一行，保留两位小数。"
        },
        {
          "type": "h3",
          "text": "参考给分点"
        },
        {
          "type": "list",
          "ordered": false,
          "items": [
            "正确读入系数并写出多项式求值函数（4 分）",
            "在 [-100, 100] 扫描并检测变号（6 分）",
            "用二分法求根（6 分）",
            "去重、排序并按格式输出（4 分）"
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
            "保证四个实根互异、相邻间隔大于 1，且都在 [-100, 100] 内",
            "时间限制 1 秒"
          ]
        },
        {
          "type": "h3",
          "text": "提示"
        },
        {
          "type": "p",
          "text": "相邻实根间隔大于 1，可用步长 0.5 扫描；根恰好落在采样点时，注意去重。"
        }
      ],
      "samples": [
        {
          "input": "1 5 -67 -209 630\n",
          "output": "-9.00\n-5.00\n2.00\n7.00",
          "note": "四个整数根"
        },
        {
          "input": "1 7 -52 -196 240\n",
          "output": "-10.00\n-4.00\n1.00\n6.00",
          "note": "根分布在零点两侧"
        },
        {
          "input": "1 -2 -77 78 432\n",
          "output": "-8.00\n-2.00\n3.00\n9.00",
          "note": "四个实根"
        }
      ],
      "reference": "用 double 计算多项式。以步长 0.5 从 -100 扫描到 100，检测相邻采样点的函数值是否变号；变号区间用二分法求根。把求出的根去重、排序后按两位小数输出。",
      "referenceCode": "#include <stdio.h>\n\nstatic double A, B, C, D, E;\nstatic double roots[4];\nstatic int rootCount = 0;\n\nstatic double f(double x) {\n    return (((A * x + B) * x + C) * x + D) * x + E;\n}\nstatic double dabs(double x) { return x < 0 ? -x : x; }\nstatic void add_root(double x) {\n    int i;\n    for (i = 0; i < rootCount; i++)\n        if (dabs(roots[i] - x) < 0.01) return;\n    if (rootCount < 4) roots[rootCount++] = x;\n}\nint main(void) {\n    double x;\n    int i, j;\n    if (scanf(\"%lf%lf%lf%lf%lf\", &A, &B, &C, &D, &E) != 5) return 0;\n    for (x = -100.0; x < 100.0; x += 0.5) {\n        double fx = f(x), x2 = x + 0.5, fx2 = f(x2);\n        if (dabs(fx) < 1e-9) add_root(x);\n        if (dabs(fx2) < 1e-9) add_root(x2);\n        if (fx * fx2 < 0.0) {\n            double l = x, r = x2, m;\n            for (i = 0; i < 100; i++) {\n                m = (l + r) / 2.0;\n                if (f(l) * f(m) <= 0.0) r = m;\n                else l = m;\n            }\n            add_root((l + r) / 2.0);\n        }\n    }\n    if (dabs(f(100.0)) < 1e-9) add_root(100.0);\n    for (i = 0; i < rootCount; i++)\n        for (j = i + 1; j < rootCount; j++)\n            if (roots[i] > roots[j]) { double t = roots[i]; roots[i] = roots[j]; roots[j] = t; }\n    for (i = 0; i < rootCount; i++) {\n        double v = roots[i];\n        if (dabs(v) < 0.005) v = 0.0;\n        printf(\"%.2f\\n\", v);\n    }\n    return 0;\n}",
      "starter": "#include <stdio.h>\n\nint main(void) {\n    /* 在此编写你的程序 */\n    return 0;\n}",
      "testCount": 10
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
          "text": "n 个小朋友围成一圈，第 i 个小朋友的评分为 r_i。每个小朋友至少分到 1 颗糖；若两个相邻小朋友评分不同，评分较高者必须比评分较低者得到更多糖；评分相同则没有额外要求。求最少需要多少颗糖。"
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
            "|r_i| ≤ 10^9",
            "保证答案在 64 位有符号整数范围内",
            "时间限制 1 秒"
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
      "difficulty": "困难",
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
            "时间限制 1 秒"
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
      "difficulty": "困难",
      "tags": [
        "数学",
        "循环",
        "取模"
      ],
      "timeLimitMs": 1000,
      "blocks": [
        {
          "type": "p",
          "text": "在一个 N×N 的点阵上（每行、每列各有 N 个点），取其中 4 个点恰好组成一个正方形的 4 个顶点，一共有多少种不同的取法？请输出答案对 1,000,000,007 取模的结果。"
        },
        {
          "type": "h3",
          "text": "输入格式"
        },
        {
          "type": "p",
          "text": "一个整数 N。"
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
            "推导或使用正确的计数公式（8 分）",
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
            "2 ≤ N ≤ 1,000,000",
            "时间限制 1 秒"
          ]
        },
        {
          "type": "h3",
          "text": "提示"
        },
        {
          "type": "p",
          "text": "总数为 sum_{k=1}^{N-1} k*(N-k)^2；在循环中边乘边取模，避免溢出。"
        }
      ],
      "samples": [
        {
          "input": "2\n",
          "output": "1",
          "note": "2×2 点阵"
        },
        {
          "input": "3\n",
          "output": "6",
          "note": "3×3 点阵"
        },
        {
          "input": "4\n",
          "output": "20",
          "note": "4×4 点阵"
        }
      ],
      "reference": "所有正方形可按其对点阵的跨度分类，总数为 sum_{k=1}^{N-1} k*(N-k)^2。用 long long 循环计算，每一步都对 1,000,000,007 取模。",
      "referenceCode": "#include <stdio.h>\n\nint main(void) {\n    int n;\n    long long k, mod = 1000000007LL, ans = 0;\n    if (scanf(\"%d\", &n) != 1) return 0;\n    for (k = 1; k < n; k++) {\n        long long a = (k % mod) * ((n - k) % mod) % mod;\n        ans = (ans + a * ((n - k) % mod)) % mod;\n    }\n    printf(\"%lld\\n\", ans);\n    return 0;\n}",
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
          "text": "输入正整数 n，求 n! = 1×2×…×n 的正约数个数，结果对 1,000,000,007 取模。"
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
          "text": "输出一个整数，表示 n! 的正约数个数对 1,000,000,007 取模后的结果。"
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
            "正确计算每个素数在 n! 中的指数（8 分）",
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
            "时间限制 1 秒"
          ]
        },
        {
          "type": "h3",
          "text": "提示"
        },
        {
          "type": "p",
          "text": "若 n! = ∏ p_i^{e_i}，则约数个数为 ∏(e_i+1)；其中 e_i = floor(n/p_i) + floor(n/p_i^2) + …。"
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
      "reference": "用筛法求出不超过 n 的素数；对每个素数 p，用勒让德公式计算它在 n! 中的指数 e，然后把约数个数乘以 (e+1)，并对 1,000,000,007 取模。",
      "referenceCode": "#include <stdio.h>\n\nint main(void) {\n    int n, i, j;\n    int prime[100001];\n    long long ans = 1, mod = 1000000007LL;\n    if (scanf(\"%d\", &n) != 1) return 0;\n    for (i = 0; i <= n; i++) prime[i] = 1;\n    if (n >= 0) prime[0] = 0;\n    if (n >= 1) prime[1] = 0;\n    for (i = 2; i * i <= n; i++)\n        if (prime[i])\n            for (j = i * i; j <= n; j += i) prime[j] = 0;\n    for (i = 2; i <= n; i++) {\n        if (!prime[i]) continue;\n        int x = n;\n        long long e = 0;\n        while (x) { x /= i; e += x; }\n        ans = ans * ((e + 1) % mod) % mod;\n    }\n    printf(\"%lld\\n\", ans);\n    return 0;\n}",
      "starter": "#include <stdio.h>\n\nint main(void) {\n    /* 在此编写你的程序 */\n    return 0;\n}",
      "testCount": 10
    }
  ]
});
})();
