/* 2026 Fall 机考预测卷 C：依据课程要求编制的模拟题。 */
(() => {
  const p = (text) => ({ type: 'p', text });
  const h3 = (text) => ({ type: 'h3', text });
  const list = (items, ordered = false) => ({ type: 'list', ordered, items });
  const note = (title, text = '', items = null) => ({ type: 'callout', kind: 'tip', title, text, items });

  window.EXAMS = window.EXAMS || {};
  window.EXAMS.machineSets = window.EXAMS.machineSets || [];
  if (window.EXAMS.machine && !window.EXAMS.machineSets.includes(window.EXAMS.machine)) {
    window.EXAMS.machineSets.push(window.EXAMS.machine);
  }

  window.EXAMS.machineSets.push({
    id: 'machineC',
    title: '2026 Fall 机考预测卷（C）',
    label: 'C',
    subtitle: '5 道完整程序题 · 本地判题 · 自幂数、矩阵旋转、变位词、买卖股票、链表去重',
    minutes: 120,
    total: 100,
    confidence: '机考历年试题未公开；本卷为依据课程要求编制的模拟题',
    note: '以完整程序为主；所有题目使用标准输入输出。',
    rules: [
      '使用 C 语言（C11），不得调用系统命令或网络。',
      '输出必须与题目要求完全一致；大小写、空格、换行与小数位均计入评分。',
      '每题时间限制 1000ms。',
      '判题只运行所提交的代码；不得提交具有破坏性的程序。'
    ],
    problems: [
      {
        id: 'p1', num: 'C1', title: '自幂数', score: 15, difficulty: '基础',
        tags: ['函数', '循环', '整数运算'],
        timeLimitMs: 1000,
        blocks: [
          p('若一个正整数等于其各位数字的位数次幂之和，则称其为自幂数。例如 153 是三位数，且 1³+5³+3³=153。输入 L、R，输出闭区间 [L, R] 内所有自幂数。'),
          h3('输入格式'),
          p('一行两个整数 L、R（100 ≤ L ≤ R ≤ 999999）。'),
          h3('输出格式'),
          p('按升序每行输出一个自幂数；最后单独一行输出 `count=总数`。若不存在，仅输出 `count=0`。'),
          h3('参考给分点'),
          list([
            "位数计算与各位数字幂求和（7 分）",
            "自幂数判断（4 分）",
            "区间遍历、计数、无解与换行（4 分）",
          ]),
          h3('数据范围'),
          list(['100 ≤ L ≤ R ≤ 999999', '时间限制 1000ms']),
          h3('提示'),
          p('先求位数 $d$，再对每一位求 $d$ 次幂并累加。由于 $0$ 的 $0$ 次幂未定义，求幂时从 $1$ 开始连乘；对于当前范围，最高位不会为 $0$。')
        ],
        samples: [
          {"input":"100 500\n","output":"153\n370\n371\n407\ncount=4","note":"常规区间"},
          {"input":"150 160\n","output":"153\ncount=1","note":"单个自幂数"},
          {"input":"500 550\n","output":"count=0","note":"无自幂数区间"},
        ],
        reference: '对区间内每个数，先统计位数 $d$，再逐位提取数字并计算其 $d$ 次幂，最后比较累加和与原数是否相等。',
        referenceCode: String.raw`#include <stdio.h>

int digits(int n) {
    int d = 0;
    while (n > 0) { d++; n /= 10; }
    return d;
}

int is_self_power(int n) {
    int d = digits(n), t = n, sum = 0, i, digit, p;
    while (t > 0) {
        digit = t % 10;
        p = 1;
        for (i = 0; i < d; i++) p *= digit;
        sum += p;
        t /= 10;
    }
    return sum == n;
}

int main(void) {
    int L, R, i, count = 0;
    if (scanf("%d%d", &L, &R) != 2) return 0;
    for (i = L; i <= R; i++) {
        if (is_self_power(i)) { printf("%d\n", i); count++; }
    }
    printf("count=%d\n", count);
    return 0;
}`,
        starter: String.raw`#include <stdio.h>

int main(void) {
    int L, R;
    scanf("%d%d", &L, &R);
    /* TODO */
    return 0;
}`,
        testCount: 10
      },
      {
        id: 'p2', num: 'C2', title: '矩阵顺时针旋转', score: 20, difficulty: '基础+',
        tags: ['二维数组', '矩阵', '坐标变换'],
        timeLimitMs: 1000,
        blocks: [
          p('输入一个 m 行 n 列的整数矩阵，输出将其顺时针旋转 90 度后得到的矩阵。'),
          h3('输入格式'),
          p('第一行两个整数 m、n（1 ≤ m, n ≤ 10）；接下来 m 行，每行 n 个整数。'),
          h3('输出格式'),
          p('输出 n 行、每行 m 个整数，表示顺时针旋转 90 度后的矩阵；同一行整数之间用一个空格分隔，行末不得有空格。'),
          h3('参考给分点'),
          list([
            "顺时针旋转的坐标映射（8 分）",
            "非方阵、1×1 等边界（5 分）",
            "矩阵读取与边界控制（4 分）",
            "输出格式（3 分）",
          ]),
          h3('数据范围'),
          list(['1 ≤ m, n ≤ 10', '矩阵元素绝对值不超过 1000']),
          h3('提示'),
          p('原矩阵 $a[i][j]$ 旋转后位于新矩阵的 $b[j][m-1-i]$（$0$ 起始下标）。也可以按列从下到上输出原矩阵：外层枚举列 $j$，内层枚举行 $i$ 从 $m-1$ 到 $0$。')
        ],
        samples: [
          {"input":"2 3\n1 2 3\n4 5 6\n","output":"4 1\n5 2\n6 3","note":"非方阵旋转"},
          {"input":"1 1\n5\n","output":"5","note":"1×1 边界"},
          {"input":"3 3\n1 2 3\n4 5 6\n7 8 9\n","output":"7 4 1\n8 5 2\n9 6 3","note":"3×3 方阵旋转"},
        ],
        reference: '旋转后的矩阵有 n 行、每行 m 个元素。对每一列 j，从最后一行向上依次输出 a[i][j]，即可得到顺时针旋转 90 度的结果。',
        referenceCode: String.raw`#include <stdio.h>

int main(void) {
    int m, n, a[10][10], i, j;
    if (scanf("%d%d", &m, &n) != 2) return 0;
    for (i = 0; i < m; i++)
        for (j = 0; j < n; j++)
            scanf("%d", &a[i][j]);
    for (j = 0; j < n; j++) {
        for (i = m - 1; i >= 0; i--) {
            if (i != m - 1) putchar(' ');
            printf("%d", a[i][j]);
        }
        putchar('\n');
    }
    return 0;
}`,
        starter: String.raw`#include <stdio.h>

int main(void) {
    int m, n, a[10][10];
    scanf("%d%d", &m, &n);
    /* TODO */
    return 0;
}`,
        testCount: 10
      },
      {
        id: 'p3', num: 'C3', title: '变位词判断', score: 20, difficulty: '基础+',
        tags: ['字符串', '字符计数', '数组'],
        timeLimitMs: 1000,
        blocks: [
          p('若两个字符串长度相同，且每个字母（区分大小写）在两个字符串中出现的次数都相同，则称它们为变位词。输入两个仅含小写字母的字符串，判断是否为变位词。'),
          h3('输入格式'),
          p('一行两个字符串，以空格分隔；字符串仅含小写字母，长度不超过 100。'),
          h3('输出格式'),
          p('若为变位词输出 `YE5`，否则输出 `NO`。'),
          h3('参考给分点'),
          list([
            "26 个字母的计数与比较（8 分）",
            "长度不同、字符频次不同时输出 NO（5 分）",
            "长度相同且频次相同时输出 YE5（4 分）",
            "输入读取与边界（3 分）",
          ]),
          h3('数据范围'),
          list(['1 ≤ 字符串长度 ≤ 100', '字符均为小写英文字母']),
          h3('提示'),
          p('用长度为 26 的计数器统计第一个字符串中每个字母的出现次数，再遍历第二个字符串做减法；最后检查所有计数是否均为 0。')
        ],
        samples: [
          {"input":"listen silent\n","output":"YE5","note":"字母重排后相同"},
          {"input":"apple pale\n","output":"NO","note":"长度不同"},
          {"input":"abcd abce\n","output":"NO","note":"同长度但字符频次不同"},
        ],
        reference: '统计两个字符串中各字母的频次并比较。若长度不同则一定不是变位词；长度相同时，用计数数组记录频次差，最后检查是否全部为 0。',
        referenceCode: String.raw`#include <stdio.h>
#include <string.h>

int main(void) {
    char a[101], b[101];
    int cnt[26] = {0}, i;
    if (scanf("%100s %100s", a, b) != 2) return 0;
    for (i = 0; a[i] != '\0'; i++) cnt[a[i] - 'a']++;
    for (i = 0; b[i] != '\0'; i++) cnt[b[i] - 'a']--;
    for (i = 0; i < 26; i++) {
        if (cnt[i] != 0) { printf("NO\n"); return 0; }
    }
    printf("YE5\n");
    return 0;
}`,
        starter: String.raw`#include <stdio.h>
#include <string.h>

int main(void) {
    char a[101], b[101];
    scanf("%100s %100s", a, b);
    /* TODO */
    return 0;
}`,
        testCount: 10
      },
      {
        "id": "p4",
        "num": "C4",
        "title": "买卖股票",
        "score": 25,
        "difficulty": "中等",
        "tags": [
          "贪心",
          "数组",
          "利润"
        ],
        "timeLimitMs": 1000,
        "testCount": 10,
        "blocks": [
          {
            "type": "p",
            "text": "给定 n 天的股票价格。每天你最多可以进行一次买卖（先买后卖），任意时刻最多持有一股，允许进行多次买卖。求最大利润。"
          },
          {
            "type": "h3",
            "text": "输入格式"
          },
          {
            "type": "p",
            "text": "第一行一个整数 n；第二行 n 个整数，表示每天的价格。"
          },
          {
            "type": "h3",
            "text": "输出格式"
          },
          {
            "type": "p",
            "text": "输出一个整数，表示最大利润。"
          },
          {
            "type": "h3",
            "text": "参考给分点"
          },
          {
            "type": "list",
            "ordered": false,
            "items": [
              "理解可以多次买卖（5 分）",
              "识别所有上涨区间（8 分）",
              "累加正利润（8 分）",
              "边界与输出（4 分）"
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
              "1 ≤ 价格 ≤ $10^9$",
              "时间限制 1000ms"
            ]
          },
          {
            "type": "h3",
            "text": "提示"
          },
          {
            "type": "p",
            "text": "只要今天的价格比昨天高，就可以获得差价；把所有上涨的差价累加即可。"
          }
        ],
        "samples": [
          {
            "input": "6\n7 1 5 3 6 4\n",
            "output": "7",
            "note": "可多次买卖"
          },
          {
            "input": "5\n1 2 3 4 5\n",
            "output": "4",
            "note": "连续上涨"
          },
          {
            "input": "5\n7 6 4 3 1\n",
            "output": "0",
            "note": "持续下跌"
          }
        ],
        "reference": "不断比较相邻两天的价格：若今天比昨天高，就把差值加入利润。等价于在所有上涨区间低买高卖。",
        "referenceCode": "#include <stdio.h>\n\nint main(void) {\n    int n, i;\n    long long prev, cur, profit = 0;\n    if (scanf(\"%d\", &n) != 1 || n <= 0) return 0;\n    if (scanf(\"%lld\", &prev) != 1) return 0;\n    for (i = 1; i < n; i++) {\n        if (scanf(\"%lld\", &cur) != 1) return 0;\n        if (cur > prev) profit += cur - prev;\n        prev = cur;\n    }\n    printf(\"%lld\\n\", profit);\n    return 0;\n}",
        "starter": "#include <stdio.h>\n\nint main(void) {\n    /* 在此编写你的程序 */\n    return 0;\n}"
      },
      {
        id: 'p5', num: 'C5', title: '链表去重', score: 20, difficulty: '中等+',
        tags: ['链表', '指针', 'malloc/free', '去重'],
        timeLimitMs: 1000,
        blocks: [
          p('从键盘读入若干个整数（以 -1 结束，-1 不进入链表），用尾插法建立单链表。删除所有重复出现的结点，只保留每个值第一次出现的结点，保持剩余结点的相对顺序。'),
          h3('输入格式'),
          p('一行若干个整数，最后一个数为 -1。'),
          h3('输出格式'),
          p('第一行输出 `count=剩余结点数`；第二行按链表顺序输出剩余元素，相邻整数之间用一个空格分隔。若链表为空，第二行输出 `empty`。'),
          h3('参考给分点'),
          list([
            "尾插法建立单链表（4 分）",
            "保留第一次出现，删除后续重复并释放（8 分）",
            "空表、多组重复的边界处理（5 分）",
            "输出格式（3 分）",
          ]),
          h3('数据范围'),
          list(['输入整数个数不超过 1000', '重复元素可能出现多次']),
          h3('提示'),
          p('对每个结点 `p`，扫描其后的链表，删除所有与 `p->data` 相同的结点；删除时维护前驱指针并释放内存。由于只保留第一次出现的结点，这个过程中不需要改变 `head`。')
        ],
        samples: [
          {"input":"1 2 1 3 2 4 -1\n","output":"count=4\n1 2 3 4","note":"重复元素只保留第一次"},
          {"input":"1 2 3 -1\n","output":"count=3\n1 2 3","note":"无重复元素"},
          {"input":"-1\n","output":"count=0\nempty","note":"空表边界"},
        ],
        reference: '创建链表后，对每个结点 p 遍历其后的所有结点；若发现值相同则删除该后继并 free，否则继续后移。最后统计并输出。',
        referenceCode: String.raw`#include <stdio.h>
#include <stdlib.h>

typedef struct Node { int data; struct Node *next; } Node;

Node *create_tail(void) {
    Node *head = NULL, *tail = NULL, *p;
    int x;
    while (scanf("%d", &x) == 1 && x != -1) {
        p = (Node *)malloc(sizeof(Node));
        if (p == NULL) break;
        p->data = x; p->next = NULL;
        if (head == NULL) head = tail = p;
        else { tail->next = p; tail = p; }
    }
    return head;
}

Node *remove_duplicates(Node *head) {
    Node *p = head, *pre, *q, *t;
    while (p != NULL) {
        pre = p;
        q = p->next;
        while (q != NULL) {
            if (q->data == p->data) {
                pre->next = q->next;
                t = q;
                q = q->next;
                free(t);
            } else {
                pre = q;
                q = q->next;
            }
        }
        p = p->next;
    }
    return head;
}

int count_list(Node *head) {
    int n = 0;
    while (head != NULL) { n++; head = head->next; }
    return n;
}

int main(void) {
    Node *head = create_tail(), *p;
    int first = 1;
    head = remove_duplicates(head);
    printf("count=%d\n", count_list(head));
    if (head == NULL) {
        printf("empty\n");
    } else {
        for (p = head; p != NULL; p = p->next) {
            if (!first) putchar(' ');
            printf("%d", p->data);
            first = 0;
        }
        putchar('\n');
    }
    return 0;
}`,
        starter: String.raw`#include <stdio.h>
#include <stdlib.h>

typedef struct Node {
    int data;
    struct Node *next;
} Node;

int main(void) {
    /* TODO: 建表、去重、输出 */
    return 0;
}`,
        testCount: 10
      }
    ]
  });
})();
