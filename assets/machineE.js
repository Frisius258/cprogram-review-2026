/* 2026 Fall 机考预测卷（E）：较难 */
(() => {
  window.EXAMS = window.EXAMS || {};
  window.EXAMS.machineSets = window.EXAMS.machineSets || [];
  window.EXAMS.machineSets.push({
  "id": "machineE",
  "label": "E",
  "title": "2026 Fall 机考预测卷（E）",
  "subtitle": "5 道完整程序题 · 较难 · 跳跃游戏、拼接最小数、含2天数、合数个数、矩阵鞍点",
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
      "id": "r1",
      "num": "E1",
      "title": "跳跃游戏",
      "score": 20,
      "difficulty": "困难",
      "tags": [
        "数组",
        "贪心",
        "最短路"
      ],
      "timeLimitMs": 1000,
      "testCount": 10,
      "blocks": [
        {
          "type": "p",
          "text": "给定一个长度为 n 的非负整数数组 a。最初你位于下标 0，每次可以从下标 i 跳到任意一个满足 i < j ≤ i + a[i] 的下标 j。求到达下标 n-1 的最少跳跃次数；如果无法到达，输出 -1。"
        },
        {
          "type": "h3",
          "text": "输入格式"
        },
        {
          "type": "p",
          "text": "第一行一个整数 n；第二行 n 个整数 a_0, a_1, ..., a_{n-1}。"
        },
        {
          "type": "h3",
          "text": "输出格式"
        },
        {
          "type": "p",
          "text": "输出一个整数，表示最少跳跃次数；无法到达时输出 -1。"
        },
        {
          "type": "h3",
          "text": "参考给分点"
        },
        {
          "type": "list",
          "ordered": false,
          "items": [
            "正确处理 n=1 的边界（4 分）",
            "维护当前可到达区间的右端点（6 分）",
            "正确计算最少跳跃次数（6 分）",
            "无法到达时输出 -1（4 分）"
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
            "0 ≤ a_i ≤ 100000",
            "时间限制 1 秒"
          ]
        },
        {
          "type": "h3",
          "text": "提示"
        },
        {
          "type": "p",
          "text": "按层扩展：当前层的可达区间为 [上一层右端点+1, 当前层右端点]，记录最少跳数。"
        }
      ],
      "samples": [
        {
          "input": "5\n2 3 1 1 4\n",
          "output": "2",
          "note": "可到达，需要 2 次"
        },
        {
          "input": "5\n3 2 1 0 4\n",
          "output": "-1",
          "note": "无法到达终点"
        },
        {
          "input": "1\n0\n",
          "output": "0",
          "note": "起点即终点"
        }
      ],
      "reference": "维护当前层能到达的最远位置和最远边界。遍历数组，在每个位置更新能跳到的最远下标；当走到当前层边界时跳数加 1，并把边界扩展到新的最远位置。若边界不再前进则无法到达。",
      "referenceCode": "#include <stdio.h>\n#include <stdlib.h>\n\nint main(void) {\n    int n, i;\n    if (scanf(\"%d\", &n) != 1 || n <= 0) return 0;\n    int *a = (int *)malloc(sizeof(int) * n);\n    if (a == NULL) return 0;\n    for (i = 0; i < n; i++) if (scanf(\"%d\", &a[i]) != 1) return 0;\n    if (n == 1) { printf(\"0\\n\"); free(a); return 0; }\n    int jumps = 0, curEnd = 0, farthest = 0;\n    for (i = 0; i < n - 1; i++) {\n        if (i + a[i] > farthest) farthest = i + a[i];\n        if (i == curEnd) {\n            jumps++;\n            curEnd = farthest;\n            if (curEnd >= n - 1) break;\n            if (curEnd == i) break;\n        }\n    }\n    if (curEnd >= n - 1) printf(\"%d\\n\", jumps);\n    else printf(\"-1\\n\");\n    free(a);\n    return 0;\n}",
      "starter": "#include <stdio.h>\n\nint main(void) {\n    /* 在此编写你的程序 */\n    return 0;\n}"
    },
    {
      "id": "r2",
      "num": "E2",
      "title": "拼接最小数",
      "score": 20,
      "difficulty": "困难",
      "tags": [
        "字符串",
        "排序",
        "自定义比较"
      ],
      "timeLimitMs": 1000,
      "testCount": 10,
      "blocks": [
        {
          "type": "p",
          "text": "给定 n 个正整数，把它们按任意顺序拼接成一个数，求能拼出的最小数。"
        },
        {
          "type": "h3",
          "text": "输入格式"
        },
        {
          "type": "p",
          "text": "第一行一个整数 n；第二行 n 个正整数（每个数不含前导零，位数不超过 10 位）。"
        },
        {
          "type": "h3",
          "text": "输出格式"
        },
        {
          "type": "p",
          "text": "输出拼接后的最小数。"
        },
        {
          "type": "h3",
          "text": "参考给分点"
        },
        {
          "type": "list",
          "ordered": false,
          "items": [
            "写出比较 a+b 与 b+a 的规则（8 分）",
            "正确排序并拼接（6 分）",
            "处理相同前缀、单个数等边界（3 分）",
            "输出格式（3 分）"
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
            "每个数最多 10 位",
            "时间限制 1 秒"
          ]
        },
        {
          "type": "h3",
          "text": "提示"
        },
        {
          "type": "p",
          "text": "对于两个数 a 和 b，如果 ab < ba，则 a 应排在 b 前面。可以用字符串比较；注意长度和位数。"
        }
      ],
      "samples": [
        {
          "input": "3\n3 30 34\n",
          "output": "30334",
          "note": "3、30、34 的排列"
        },
        {
          "input": "5\n9 91 90 99 9\n",
          "output": "90919999",
          "note": "9 与 90、91、99 的比较"
        },
        {
          "input": "1\n7\n",
          "output": "7",
          "note": "只有一个数"
        }
      ],
      "reference": "把每个数按字符串保存。比较两个数 a、b 时，比较字符串 ab 与 ba 的字典序；若 ab 更小，则 a 应排在 b 前。排序后依次输出即可。",
      "referenceCode": "#include <stdio.h>\n#include <stdlib.h>\n#include <string.h>\n\ntypedef struct { char s[16]; } Num;\nstatic int cmp(const void *a, const void *b) {\n    const Num *x = (const Num *)a, *y = (const Num *)b;\n    char ab[33], ba[33];\n    strcpy(ab, x->s); strcat(ab, y->s);\n    strcpy(ba, y->s); strcat(ba, x->s);\n    return strcmp(ab, ba);\n}\nint main(void) {\n    int n, i;\n    if (scanf(\"%d\", &n) != 1 || n <= 0) return 0;\n    Num *nums = (Num *)malloc(sizeof(Num) * n);\n    if (nums == NULL) return 0;\n    for (i = 0; i < n; i++) if (scanf(\"%15s\", nums[i].s) != 1) return 0;\n    qsort(nums, n, sizeof(Num), cmp);\n    for (i = 0; i < n; i++) printf(\"%s\", nums[i].s);\n    printf(\"\\n\");\n    free(nums);\n    return 0;\n}",
      "starter": "#include <stdio.h>\n\nint main(void) {\n    /* 在此编写你的程序 */\n    return 0;\n}"
    },
    {
      "id": "r3",
      "num": "E3",
      "title": "含2天数",
      "score": 20,
      "difficulty": "困难",
      "tags": [
        "日期",
        "循环",
        "枚举"
      ],
      "timeLimitMs": 1000,
      "testCount": 10,
      "blocks": [
        {
          "type": "p",
          "text": "日历中只显示年、月、日。给定起始年份 Y1 和结束年份 Y2，统计从 Y1 年 1 月 1 日到 Y2 年 12 月 31 日之间，年月日的数位中包含数字 2 的天数。"
        },
        {
          "type": "h3",
          "text": "输入格式"
        },
        {
          "type": "p",
          "text": "两个整数 Y1、Y2（1900 ≤ Y1 ≤ Y2 ≤ 9999）。"
        },
        {
          "type": "h3",
          "text": "输出格式"
        },
        {
          "type": "p",
          "text": "输出一个整数，表示满足条件的天数。"
        },
        {
          "type": "h3",
          "text": "参考给分点"
        },
        {
          "type": "list",
          "ordered": false,
          "items": [
            "正确判断闰年与每月天数（6 分）",
            "正确枚举年份与日期（8 分）",
            "按位判断数字 2（4 分）",
            "计数准确（2 分）"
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
            "1900 ≤ Y1 ≤ Y2 ≤ 9999",
            "时间限制 1 秒"
          ]
        },
        {
          "type": "h3",
          "text": "提示"
        },
        {
          "type": "p",
          "text": "先判断年、月、日各自的十进制数位中是否含 2；注意闰年 2 月有 29 天，1900 年不是闰年。"
        }
      ],
      "samples": [
        {
          "input": "2020 2020\n",
          "output": "366",
          "note": "2020 年全年"
        },
        {
          "input": "1900 1900\n",
          "output": "179",
          "note": "1900 年全年"
        },
        {
          "input": "1900 1901\n",
          "output": "358",
          "note": "两个年份"
        }
      ],
      "reference": "统计区间内每个年份、每个月的每一天，若年份、月份或日期的十进制表示中出现数字 2，则答案加 1。闰年按能被 4 整除且不能被 100 整除，或能被 400 整除的规则判断。",
      "referenceCode": "#include <stdio.h>\n\nstatic int has2(int x) {\n    if (x < 0) x = -x;\n    while (x > 0) { if (x % 10 == 2) return 1; x /= 10; }\n    return 0;\n}\nstatic int leap(int y) {\n    return (y % 4 == 0 && y % 100 != 0) || (y % 400 == 0);\n}\nint main(void) {\n    int y1, y2, y, m, d, ans = 0;\n    int mdays[13] = {0,31,28,31,30,31,30,31,31,30,31,30,31};\n    if (scanf(\"%d%d\", &y1, &y2) != 2) return 0;\n    for (y = y1; y <= y2; y++) {\n        int yd = has2(y);\n        for (m = 1; m <= 12; m++) {\n            int days = mdays[m];\n            if (m == 2 && leap(y)) days = 29;\n            for (d = 1; d <= days; d++) {\n                if (yd || has2(m) || has2(d)) ans++;\n            }\n        }\n    }\n    printf(\"%d\\n\", ans);\n    return 0;\n}",
      "starter": "#include <stdio.h>\n\nint main(void) {\n    /* 在此编写你的程序 */\n    return 0;\n}"
    },
    {
      "id": "r4",
      "num": "E4",
      "title": "合数个数",
      "score": 20,
      "difficulty": "困难",
      "tags": [
        "素数筛",
        "区间计数"
      ],
      "timeLimitMs": 1000,
      "testCount": 10,
      "blocks": [
        {
          "type": "p",
          "text": "一个大于 1 且除了 1 和它本身还有其他正约数的整数称为合数。给定 L 和 R，求闭区间 [L, R] 内合数的个数。"
        },
        {
          "type": "h3",
          "text": "输入格式"
        },
        {
          "type": "p",
          "text": "一行两个整数 L、R（1 ≤ L ≤ R ≤ 10,000,000）。"
        },
        {
          "type": "h3",
          "text": "输出格式"
        },
        {
          "type": "p",
          "text": "输出一个整数，表示区间内合数的个数。"
        },
        {
          "type": "h3",
          "text": "参考给分点"
        },
        {
          "type": "list",
          "ordered": false,
          "items": [
            "正确筛出区间内的素数（8 分）",
            "正确区分 1、素数与合数（6 分）",
            "完成区间计数并输出（6 分）"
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
            "1 ≤ L ≤ R ≤ 10,000,000",
            "时间限制 1 秒"
          ]
        },
        {
          "type": "h3",
          "text": "提示"
        },
        {
          "type": "p",
          "text": "先筛出不超过 R 的素数；区间中大于 1 且不是素数的数就是合数。注意 1 不是合数。"
        }
      ],
      "samples": [
        {
          "input": "1 10\n",
          "output": "5",
          "note": "1 到 10"
        },
        {
          "input": "4 6\n",
          "output": "2",
          "note": "4 到 6"
        },
        {
          "input": "2 2\n",
          "output": "0",
          "note": "单个 2"
        }
      ],
      "reference": "用筛法求出不超过 R 的所有素数，然后在区间 [L, R] 中统计大于 1 且不是素数的数。若 L ≤ 1，需要排除 1。",
      "referenceCode": "#include <stdio.h>\n#include <stdlib.h>\n\nint main(void) {\n    int L, R, i, j, count = 0;\n    if (scanf(\"%d%d\", &L, &R) != 2) return 0;\n    unsigned char *prime = (unsigned char *)malloc((size_t)(R + 1));\n    if (prime == NULL) return 0;\n    for (i = 0; i <= R; i++) prime[i] = 1;\n    if (R >= 0) prime[0] = 0;\n    if (R >= 1) prime[1] = 0;\n    for (i = 2; (long long)i * i <= R; i++)\n        if (prime[i])\n            for (j = i * i; j <= R; j += i) prime[j] = 0;\n    for (i = L; i <= R; i++) if (i > 1 && !prime[i]) count++;\n    printf(\"%d\\n\", count);\n    free(prime);\n    return 0;\n}",
      "starter": "#include <stdio.h>\n\nint main(void) {\n    /* 在此编写你的程序 */\n    return 0;\n}"
    },
    {
      "id": "r5",
      "num": "E5",
      "title": "矩阵鞍点",
      "score": 20,
      "difficulty": "困难",
      "tags": [
        "二维数组",
        "条件判断"
      ],
      "timeLimitMs": 1000,
      "testCount": 10,
      "blocks": [
        {
          "type": "p",
          "text": "给定一个 n 行 m 列的整数矩阵。若一个元素同时是所在行的最小值与所在列的最大值，则称它为一个鞍点。请找出所有鞍点，按行号从小到大的顺序输出；同一行按列号从小到大输出。"
        },
        {
          "type": "h3",
          "text": "输入格式"
        },
        {
          "type": "p",
          "text": "第一行两个整数 n、m；接下来 n 行，每行 m 个整数。"
        },
        {
          "type": "h3",
          "text": "输出格式"
        },
        {
          "type": "p",
          "text": "第一行输出鞍点个数；随后每行输出一个鞍点的行号、列号和值，行号和列号从 1 开始。如果没有鞍点，只输出 0。"
        },
        {
          "type": "h3",
          "text": "参考给分点"
        },
        {
          "type": "list",
          "ordered": false,
          "items": [
            "正确定义行最小与列最大条件（6 分）",
            "枚举并正确判断鞍点（8 分）",
            "处理重复值与多个鞍点（4 分）",
            "输出格式正确（2 分）"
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
            "1 ≤ n, m ≤ 100",
            "元素为整数，绝对值不超过 10^9",
            "时间限制 1 秒"
          ]
        },
        {
          "type": "h3",
          "text": "提示"
        },
        {
          "type": "p",
          "text": "对每个位置分别检查整行与整列；行最小与列最大都允许相等，所以可能有多个鞍点。"
        }
      ],
      "samples": [
        {
          "input": "3 3\n1 2 3\n4 5 6\n7 8 9\n",
          "output": "1\n3 1 7",
          "note": "一个鞍点"
        },
        {
          "input": "2 2\n1 2\n3 4\n",
          "output": "1\n2 1 3",
          "note": "2×2 矩阵"
        },
        {
          "input": "2 2\n5 5\n5 5\n",
          "output": "4\n1 1 5\n1 2 5\n2 1 5\n2 2 5",
          "note": "所有元素相同"
        }
      ],
      "reference": "对矩阵中的每个元素，检查它是否不大于本行所有元素，并且不小于本列所有元素。若是，则记录其行号、列号和值；最后按行优先顺序输出。",
      "referenceCode": "#include <stdio.h>\n\nint main(void) {\n    int n, m, i, j, k, count = 0;\n    int a[100][100];\n    int ansI[10000], ansJ[10000], ansV[10000];\n    if (scanf(\"%d%d\", &n, &m) != 2) return 0;\n    for (i = 0; i < n; i++) for (j = 0; j < m; j++) if (scanf(\"%d\", &a[i][j]) != 1) return 0;\n    for (i = 0; i < n; i++) {\n        for (j = 0; j < m; j++) {\n            int rowMin = 1, colMax = 1;\n            for (k = 0; k < m; k++) if (a[i][k] < a[i][j]) rowMin = 0;\n            for (k = 0; k < n; k++) if (a[k][j] > a[i][j]) colMax = 0;\n            if (rowMin && colMax) {\n                ansI[count] = i; ansJ[count] = j; ansV[count] = a[i][j]; count++;\n            }\n        }\n    }\n    printf(\"%d\\n\", count);\n    for (k = 0; k < count; k++) printf(\"%d %d %d\\n\", ansI[k] + 1, ansJ[k] + 1, ansV[k]);\n    return 0;\n}",
      "starter": "#include <stdio.h>\n\nint main(void) {\n    /* 在此编写你的程序 */\n    return 0;\n}"
    }
  ]
});
})();
