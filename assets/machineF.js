/* 2026 Fall 机考预测卷（F） */
(() => {
  window.EXAMS = window.EXAMS || {};
  window.EXAMS.machineSets = window.EXAMS.machineSets || [];
  window.EXAMS.machineSets.push({
  "id": "machineF",
  "label": "F",
  "title": "2026 Fall 机考预测卷（F）",
  "subtitle": "5 道完整程序题 · 按难度递增 · 分段函数、语法符号、成绩排序、删数问题、互质数对",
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
      "id": "s1",
      "num": "F1",
      "title": "分段函数",
      "score": 20,
      "difficulty": "基础",
      "tags": [
        "分支",
        "浮点",
        "格式化"
      ],
      "timeLimitMs": 1000,
      "testCount": 10,
      "blocks": [
        {
          "type": "p",
          "text": "计算以下分段函数在给定 x 处的值：\n$y=\\begin{cases}-x+2.5,&0\\le x<5,\\\\2-1.5(x-3)^2,&5\\le x<10,\\\\x/2-1.5,&10\\le x<20.\\end{cases}$"
        },
        {
          "type": "h3",
          "text": "输入格式"
        },
        {
          "type": "p",
          "text": "一个实数 x（$0 ≤ x < 20$）。"
        },
        {
          "type": "h3",
          "text": "输出格式"
        },
        {
          "type": "p",
          "text": "输出 y = f(x)，保留小数点后三位。"
        },
        {
          "type": "h3",
          "text": "参考给分点"
        },
        {
          "type": "list",
          "ordered": false,
          "items": [
            "正确读入实数（4 分）",
            "正确写出三个分支的表达式（8 分）",
            "正确使用区间端点（4 分）",
            "按三位小数输出（4 分）"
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
            "$0 ≤ x < 20$",
            "时间限制 1000ms"
          ]
        },
        {
          "type": "h3",
          "text": "提示"
        },
        {
          "type": "p",
          "text": "注意 0、5、10 三个分界点应归入哪一段。"
        }
      ],
      "samples": [
        {
          "input": "1.0\n",
          "output": "1.500",
          "note": "$0 ≤ x < 5$"
        },
        {
          "input": "5.0\n",
          "output": "-4.000",
          "note": "x = 5"
        },
        {
          "input": "10.0\n",
          "output": "3.500",
          "note": "x = 10"
        }
      ],
      "reference": "按 x 所在区间选择对应表达式，用 double 计算，并按 %.3f 输出。",
      "referenceCode": "#include <stdio.h>\n\nint main(void) {\n    double x, y;\n    if (scanf(\"%lf\", &x) != 1) return 0;\n    if (x >= 0.0 && x < 5.0) y = -x + 2.5;\n    else if (x >= 5.0 && x < 10.0) y = 2.0 - 1.5 * (x - 3.0) * (x - 3.0);\n    else y = x / 2.0 - 1.5;\n    printf(\"%.3f\\n\", y);\n    return 0;\n}",
      "starter": "#include <stdio.h>\n\nint main(void) {\n    /* 在此编写你的程序 */\n    return 0;\n}"
    },
    {
      "id": "s5",
      "num": "F2",
      "title": "语法符号",
      "score": 20,
      "difficulty": "基础+",
      "tags": [
        "字符串",
        "迭代",
        "递推"
      ],
      "timeLimitMs": 1000,
      "testCount": 10,
      "blocks": [
        {
          "type": "p",
          "text": "构建一个字符序列：第 1 行为 \"0\"；从第 2 行起，把上一行中的字符 0 替换为 \"01\"，字符 1 替换为 \"10\"。例如第 1 行为 0，第 2 行为 01，第 3 行为 0110。"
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
          "text": "输出第 n 行的完整字符序列。"
        },
        {
          "type": "h3",
          "text": "参考给分点"
        },
        {
          "type": "list",
          "ordered": false,
          "items": [
            "正确理解替换规则（5 分）",
            "正确生成下一行（7 分）",
            "正确处理迭代次数与边界（5 分）",
            "输出完整字符串（3 分）"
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
            "1 ≤ n ≤ 20",
            "时间限制 1000ms"
          ]
        },
        {
          "type": "h3",
          "text": "提示"
        },
        {
          "type": "p",
          "text": "行长度每轮翻倍，$n=20$ 时长度为 $2^{19}$；使用两个字符数组交替保存当前行与下一行。"
        }
      ],
      "samples": [
        {
          "input": "1\n",
          "output": "0",
          "note": "第 1 行"
        },
        {
          "input": "2\n",
          "output": "01",
          "note": "第 2 行"
        },
        {
          "input": "3\n",
          "output": "0110",
          "note": "第 3 行"
        }
      ],
      "reference": "用字符数组保存当前行。每一轮遍历当前行，遇到 0 就追加 01，遇到 1 就追加 10，重复 n-1 轮后输出。",
      "referenceCode": "#include <stdio.h>\n\nint main(void) {\n    int n, step, i, k;\n    static char a[1 << 20], b[1 << 20];\n    if (scanf(\"%d\", &n) != 1 || n < 1 || n > 20) return 0;\n    a[0] = '0'; a[1] = '\\0';\n    for (step = 2; step <= n; step++) {\n        k = 0;\n        for (i = 0; a[i] != '\\0'; i++) {\n            if (a[i] == '0') { b[k++] = '0'; b[k++] = '1'; }\n            else { b[k++] = '1'; b[k++] = '0'; }\n        }\n        b[k] = '\\0';\n        for (i = 0; i <= k; i++) a[i] = b[i];\n    }\n    printf(\"%s\\n\", a);\n    return 0;\n}",
      "starter": "#include <stdio.h>\n\nint main(void) {\n    /* 在此编写你的程序 */\n    return 0;\n}"
    },
    {
      "id": "s2",
      "num": "F3",
      "title": "成绩排序",
      "score": 20,
      "difficulty": "中等",
      "tags": [
        "结构体",
        "排序",
        "多关键字"
      ],
      "timeLimitMs": 1000,
      "testCount": 10,
      "blocks": [
        {
          "type": "p",
          "text": "输入 n 名学生的学号、姓名和三门课成绩，计算每人的总分。按总分从高到低排序；总分相同的，按学号从小到大排序。"
        },
        {
          "type": "h3",
          "text": "输入格式"
        },
        {
          "type": "p",
          "text": "第一行一个整数 n；接下来 n 行，每行依次为学号、姓名、三门课成绩。"
        },
        {
          "type": "h3",
          "text": "输出格式"
        },
        {
          "type": "p",
          "text": "按排序后的顺序输出 n 行，每行依次为学号、姓名、总分。"
        },
        {
          "type": "h3",
          "text": "参考给分点"
        },
        {
          "type": "list",
          "ordered": false,
          "items": [
            "读入并保存学生记录（6 分）",
            "计算总分（4 分）",
            "总分降序与学号升序（7 分）",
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
            "1 ≤ n ≤ 100",
            "学号为不含空格的字符串，姓名不含空格",
            "成绩为 0 到 100 的整数",
            "时间限制 1000ms"
          ]
        },
        {
          "type": "h3",
          "text": "提示"
        },
        {
          "type": "p",
          "text": "用结构体保存记录；冒泡比较时先比较总分，再比较学号。"
        }
      ],
      "samples": [
        {
          "input": "3\n20260001 Alice 90 85 80\n20260002 Bob 95 90 85\n20260003 Carol 90 85 80\n",
          "output": "20260002 Bob 270\n20260001 Alice 255\n20260003 Carol 255",
          "note": "三人成绩"
        },
        {
          "input": "5\n20260005 Eve 90 80 70\n20260001 Alice 80 80 80\n20260003 Carol 90 90 90\n20260004 Dave 60 70 80\n20260002 Bob 100 90 80\n",
          "output": "20260002 Bob 270\n20260003 Carol 270\n20260001 Alice 240\n20260005 Eve 240\n20260004 Dave 210",
          "note": "总分相同"
        },
        {
          "input": "1\n20270001 Zoe 100 100 100\n",
          "output": "20270001 Zoe 300",
          "note": "一名学生"
        }
      ],
      "reference": "定义结构体保存学号、姓名与总分。用冒泡排序：相邻两人比较，总分低者后移；总分相同则学号大者后移。最后依次输出。",
      "referenceCode": "#include <stdio.h>\n#include <stdlib.h>\n#include <string.h>\n\ntypedef struct {\n    char id[20];\n    char name[20];\n    int total;\n} Student;\n\nint main(void) {\n    int n, i, j;\n    if (scanf(\"%d\", &n) != 1 || n <= 0) return 0;\n    Student *st = (Student *)malloc(sizeof(Student) * n);\n    if (st == NULL) return 0;\n    for (i = 0; i < n; i++) {\n        int a, b, c;\n        if (scanf(\"%19s%19s%d%d%d\", st[i].id, st[i].name, &a, &b, &c) != 5) return 0;\n        st[i].total = a + b + c;\n    }\n    for (i = 0; i < n - 1; i++) {\n        for (j = 0; j < n - 1 - i; j++) {\n            if (st[j].total < st[j + 1].total ||\n                (st[j].total == st[j + 1].total && strcmp(st[j].id, st[j + 1].id) > 0)) {\n                Student tmp = st[j];\n                st[j] = st[j + 1];\n                st[j + 1] = tmp;\n            }\n        }\n    }\n    for (i = 0; i < n; i++) printf(\"%s %s %d\\n\", st[i].id, st[i].name, st[i].total);\n    free(st);\n    return 0;\n}\n",
      "starter": "#include <stdio.h>\n\nint main(void) {\n    /* 在此编写你的程序 */\n    return 0;\n}"
    },
    {
      "id": "s3",
      "num": "F4",
      "title": "删数问题",
      "score": 20,
      "difficulty": "困难",
      "tags": [
        "贪心",
        "栈",
        "字符串"
      ],
      "timeLimitMs": 1000,
      "testCount": 10,
      "blocks": [
        {
          "type": "p",
          "text": "给定一个数字串 $s$ 和一个整数 $k$。请从 $s$ 中删除 $k$ 个数字，使剩下的数字按原顺序组成的新整数尽可能小。"
        },
        {
          "type": "h3",
          "text": "输入格式"
        },
        {
          "type": "p",
          "text": "第一行一个数字串 $s$（只含数字 0–9，长度不超过 1000，可能含前导零）；第二行一个整数 $k$。"
        },
        {
          "type": "h3",
          "text": "输出格式"
        },
        {
          "type": "p",
          "text": "输出删除 $k$ 个数字后能得到的最小整数。结果不含前导零；若剩余数字全为 0，输出 0。"
        },
        {
          "type": "h3",
          "text": "参考给分点"
        },
        {
          "type": "list",
          "ordered": false,
          "items": [
            "正确维护单调栈（8 分）",
            "正确处理遍历结束后剩余的删除次数（5 分）",
            "处理前导零与全零结果（4 分）",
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
            "2 ≤ |s| ≤ 1000",
            "1 ≤ k < |s|",
            "时间限制 1000ms"
          ]
        },
        {
          "type": "h3",
          "text": "提示"
        },
        {
          "type": "p",
          "text": "从左到右扫描，用一个栈保存已经保留的数字；如果当前数字比栈顶小且还可以删除，就不断弹出栈顶。扫描结束后如果还没删够，再从栈尾删除。"
        }
      ],
      "samples": [
        {
          "input": "1432219\n3\n",
          "output": "1219",
          "note": "删去 4、3、2"
        },
        {
          "input": "10200\n1\n",
          "output": "200",
          "note": "删去 1，剩下 0200，去掉前导零"
        },
        {
          "input": "10\n1\n",
          "output": "0",
          "note": "删去 1，结果为 0"
        }
      ],
      "reference": "用字符数组模拟栈。从左到右扫描 $s$：当还可以删除且栈顶数字大于当前数字时不断弹栈；把当前数字入栈。遍历结束后若还需删除，就从栈尾删除。最后去掉前导零，全为 0 时输出 0。",
      "referenceCode": "#include <stdio.h>\n#include <string.h>\n\nint main(void) {\n    char s[1005], st[1005];\n    int k, top = 0, i, start = 0;\n    if (scanf(\"%1000s\", s) != 1) return 0;\n    if (scanf(\"%d\", &k) != 1 || k < 0) return 0;\n    for (i = 0; s[i] != '\\0'; i++) {\n        while (k > 0 && top > 0 && st[top - 1] > s[i]) {\n            top--;\n            k--;\n        }\n        st[top++] = s[i];\n    }\n    while (k > 0 && top > 0) {\n        top--;\n        k--;\n    }\n    while (start < top && st[start] == '0') start++;\n    if (start == top) {\n        printf(\"0\\n\");\n    } else {\n        for (i = start; i < top; i++) putchar(st[i]);\n        putchar('\\n');\n    }\n    return 0;\n}\n",
      "starter": "#include <stdio.h>\n\nint main(void) {\n    /* 在此编写你的程序 */\n    return 0;\n}"
    },
    {
      "id": "s4",
      "num": "F5",
      "title": "互质数对",
      "score": 20,
      "difficulty": "困难+",
      "tags": [
        "数论",
        "欧拉函数",
        "筛法"
      ],
      "timeLimitMs": 1000,
      "testCount": 10,
      "blocks": [
        {
          "type": "p",
          "text": "给定正整数 n，求满足 1 ≤ i < j ≤ n 且 gcd(i, j) = 1 的数对 (i, j) 的个数。"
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
          "text": "输出一个整数，表示互质数对的个数。"
        },
        {
          "type": "h3",
          "text": "参考给分点"
        },
        {
          "type": "list",
          "ordered": false,
          "items": [
            "理解欧拉函数的含义（8 分）",
            "用筛法计算 $φ(1)$ 到 $φ(n)$（6 分）",
            "正确累加并处理 64 位范围（6 分）"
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
            "1 ≤ n ≤ 1,000,000",
            "时间限制 1000ms"
          ]
        },
        {
          "type": "h3",
          "text": "提示"
        },
        {
          "type": "p",
          "text": "固定较大的数 $j$，与 $j$ 互质且小于 $j$ 的数有 $φ(j)$ 个；答案就是 $∑_{j=2}^{n} φ(j)$。"
        }
      ],
      "samples": [
        {
          "input": "1\n",
          "output": "0",
          "note": "n = 1"
        },
        {
          "input": "2\n",
          "output": "1",
          "note": "n = 2"
        },
        {
          "input": "3\n",
          "output": "3",
          "note": "n = 3"
        }
      ],
      "reference": "用线性或埃氏筛法求出 1 到 n 的欧拉函数 $φ(k)$，然后把 $φ(2)$ 到 $φ(n)$ 相加。答案可能超过 32 位，使用 long long。",
      "referenceCode": "#include <stdio.h>\n#include <stdlib.h>\n\nint main(void) {\n    int n, i, j;\n    if (scanf(\"%d\", &n) != 1 || n < 1) return 0;\n    long long *phi = (long long *)malloc(sizeof(long long) * (n + 1));\n    if (phi == NULL) return 0;\n    for (i = 0; i <= n; i++) phi[i] = i;\n    for (i = 2; i <= n; i++)\n        if (phi[i] == i)\n            for (j = i; j <= n; j += i) phi[j] -= phi[j] / i;\n    long long ans = 0;\n    for (i = 2; i <= n; i++) ans += phi[i];\n    printf(\"%lld\\n\", ans);\n    free(phi);\n    return 0;\n}",
      "starter": "#include <stdio.h>\n\nint main(void) {\n    /* 在此编写你的程序 */\n    return 0;\n}"
    }
  ]
});
})();
