/* 2026 Fall 机考预测卷 B：依据课程要求编制的模拟题。 */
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
    id: 'machineB',
    title: '2026 Fall 机考预测卷（B）',
    label: 'B',
    subtitle: '5 道完整程序题 · 本地判题 · 回文素数、矩阵鞍点、字符串替换、文件排序、链表插入',
    minutes: 120,
    total: 100,
    confidence: '机考历年试题未公开；本卷为依据课程要求编制的模拟题',
    note: '机考或上机题通常以完整程序为主：从标准输入读取数据，并向标准输出写入结果。除 N4 外，本题集均使用标准输入输出；N4 需要读写当前目录下的文件。建议限时 120 分钟；若以基础训练为主，可先完成 N1–N3。',
    rules: [
      '使用 C 语言（C11），不得调用系统命令或网络。',
      '输出必须与题目要求完全一致；大小写、空格、换行与小数位均计入评分。',
      'N4 会同时检查屏幕输出和 report.txt；判题时会自动创建 sales.txt。',
      '代码保存在本机浏览器中，刷新页面不会丢失。',
      '判题只运行所提交的代码：本地服务模式使用本机 gcc，静态托管模式使用浏览器内编译器；不得提交具有破坏性的程序。'
    ],
    problems: [
      {
        id: 'n1', num: 'N1', title: '回文素数', score: 15, difficulty: '基础',
        tags: ['函数', '素数', '回文', '循环'],
        timeLimitMs: 1500,
        blocks: [
          p('输入两个整数 L 和 R，输出闭区间 [L, R] 内所有既是素数又是回文数的整数。'),
          h3('输入格式'),
          p('一行两个整数 L、R（2 ≤ L ≤ R ≤ 100000）。'),
          h3('输出格式'),
          p('按升序每行输出一个满足条件的整数；最后单独一行输出 `count=总数`。若没有满足条件的数，仅输出 `count=0`。'),
          h3('参考给分点'),
          list([
            "is_prime 素数判断（5 分）",
            "is_pal 回文判断（5 分）",
            "区间遍历、计数、无解与换行格式（5 分）",
          ]),
          h3('数据范围'),
          list(['2 ≤ L ≤ R ≤ 100000', '时间限制 1.5 秒']),
          h3('提示'),
          p('分别编写 `is_prime` 与 `is_pal` 两个函数，再在区间内联合判断。回文数是指从左向右读与从右向左读相同的数。')
        ],
        samples: [
          {"input":"10 200\n","output":"11\n101\n131\n151\n181\n191\ncount=6","note":"常规区间"},
          {"input":"2 2\n","output":"2\ncount=1","note":"最小回文素数 2"},
          {"input":"12 20\n","output":"count=0","note":"无解区间"},
        ],
        reference: '素数用试除法判断；回文数用整数反转后与原数比较。遍历区间 [L,R]，同时满足两个条件的数逐行输出，计数器累加。',
        referenceCode: String.raw`#include <stdio.h>

int is_prime(int n) {
    int i;
    if (n < 2) return 0;
    for (i = 2; i * i <= n; i++) if (n % i == 0) return 0;
    return 1;
}

int is_pal(int n) {
    int t = n, rev = 0;
    while (t > 0) { rev = rev * 10 + t % 10; t /= 10; }
    return rev == n;
}

int main(void) {
    int L, R, i, count = 0;
    if (scanf("%d%d", &L, &R) != 2) return 0;
    for (i = L; i <= R; i++) {
        if (is_prime(i) && is_pal(i)) { printf("%d\n", i); count++; }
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
        id: 'n2', num: 'N2', title: '矩阵鞍点', score: 20, difficulty: '基础+',
        tags: ['二维数组', '矩阵', '查找'],
        timeLimitMs: 1000,
        blocks: [
          p('输入一个 m 行 n 列的整数矩阵。若存在鞍点（该元素在其所在行中最小，且在其所在列中最大），输出第一个鞍点的位置与值；否则输出 `none`。'),
          h3('输入格式'),
          p('第一行两个整数 m、n（1 ≤ m, n ≤ 10）；接下来 m 行，每行 n 个整数。'),
          h3('输出格式'),
          p('若存在鞍点，输出一行 `row=行号 col=列号 value=值`（行号、列号从 1 开始）。若存在多个鞍点，输出行号最小者；行号相同则输出列号最小者。若不存在，输出 `none`。'),
          h3('参考给分点'),
          list([
            "行最小且列最大的鞍点判断（8 分）",
            "多鞍点按行号、列号最小输出（5 分）",
            "无鞍点输出 none（3 分）",
            "1×1、1×n、n×1 等边界与格式（4 分）",
          ]),
          h3('数据范围'),
          list(['1 ≤ m, n ≤ 10', '矩阵元素绝对值不超过 1000']),
          h3('提示'),
          p('对每个元素分别检查：是否为所在行的最小值、是否为所在列的最大值。按行优先扫描，遇到第一个满足条件的元素即输出。')
        ],
        samples: [
          {"input":"3 3\n1 2 3\n4 5 6\n7 8 9\n","output":"row=3 col=1 value=7","note":"常规矩阵，存在鞍点"},
          {"input":"1 1\n5\n","output":"row=1 col=1 value=5","note":"1×1 边界"},
          {"input":"2 2\n1 1\n1 1\n","output":"row=1 col=1 value=1","note":"多个鞍点时取行列号最小"},
        ],
        reference: '按行、列顺序枚举每个元素；对每个位置扫描其所在行与所在列，判断行最小与列最大。首次满足条件的位置即为所求；全部枚举完仍无结果则输出 none。',
        referenceCode: String.raw`#include <stdio.h>

int main(void) {
    int m, n, a[10][10], i, j, k;
    if (scanf("%d%d", &m, &n) != 2) return 0;
    for (i = 0; i < m; i++)
        for (j = 0; j < n; j++)
            scanf("%d", &a[i][j]);
    for (i = 0; i < m; i++) {
        for (j = 0; j < n; j++) {
            int rowMin = 1, colMax = 1;
            for (k = 0; k < n; k++) if (a[i][k] < a[i][j]) rowMin = 0;
            for (k = 0; k < m; k++) if (a[k][j] > a[i][j]) colMax = 0;
            if (rowMin && colMax) {
                printf("row=%d col=%d value=%d\n", i + 1, j + 1, a[i][j]);
                return 0;
            }
        }
    }
    printf("none\n");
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
        id: 'n3', num: 'N3', title: '字符串替换', score: 20, difficulty: '中等',
        tags: ['字符串', '字符数组', '指针'],
        timeLimitMs: 1000,
        blocks: [
          p('输入三个不含空格的字符串 s、old、new，把 s 中所有从左到右、不重叠出现的 old 替换为 new，输出替换后的字符串。'),
          h3('输入格式'),
          p('一行三个字符串，以空格分隔：s、old、new。s 长度不超过 200，old 与 new 长度不超过 20；结果长度不超过 1000。'),
          h3('输出格式'),
          p('输出替换后的字符串并换行。若 old 未出现，则原样输出 s。'),
          h3('参考给分点'),
          list([
            "从左到右匹配、非重叠替换（8 分）",
            "old 未出现时原样输出（4 分）",
            "新串长度、连续匹配与尾部字符处理（5 分）",
            "输入读取与输出格式（3 分）",
          ]),
          h3('数据范围'),
          list(['1 ≤ |old|, |new| ≤ 20', '|s| ≤ 200', '替换结果长度 ≤ 1000']),
          h3('提示'),
          p('从左到右扫描 s：若当前位置开始的 |old| 个字符与 old 相同，则把 new 追加到结果中并跳过 |old| 个字符；否则复制当前字符。可使用 `strncmp` 与 `strcpy`。'),
          note('重叠匹配的处理', '替换按不重叠方式计算。例如在 `aaaa` 中用 `aa` 替换为 `b`，从左到右得到 `bb`，而不是 `ab` 或其他结果。')
        ],
        samples: [
          {"input":"aaaa aa b\n","output":"bb","note":"同一字符串内多次替换"},
          {"input":"aaaaa aa b\n","output":"bba","note":"不重叠替换并保留尾部字符"},
          {"input":"abcabc x y\n","output":"abcabc","note":"old 未出现时原样输出"},
        ],
        reference: '用两个下标分别扫描原串与构造结果串。每次比较当前位置是否匹配 old；匹配则复制 new 并跳过 old 的长度，不匹配则复制一个字符。',
        referenceCode: String.raw`#include <stdio.h>
#include <string.h>

int main(void) {
    char s[201], old[21], new_s[21], res[2001];
    int i, o = 0, n, oldlen, newlen;
    if (scanf("%200s %20s %20s", s, old, new_s) != 3) return 0;
    oldlen = (int)strlen(old);
    newlen = (int)strlen(new_s);
    n = (int)strlen(s);
    for (i = 0; i < n;) {
        if (i + oldlen <= n && strncmp(s + i, old, oldlen) == 0) {
            strcpy(res + o, new_s);
            o += newlen;
            i += oldlen;
        } else {
            res[o++] = s[i++];
        }
    }
    res[o] = '\0';
    printf("%s\n", res);
    return 0;
}`,
        starter: String.raw`#include <stdio.h>
#include <string.h>

int main(void) {
    char s[201], old[21], new_s[21], res[2001];
    scanf("%200s %20s %20s", s, old, new_s);
    /* TODO */
    return 0;
}`,
        testCount: 10
      },
      {
        id: 'n4', num: 'N4', title: '销售数据文件', score: 25, difficulty: '中等',
        tags: ['结构体', '文件', '排序', '格式化输出'],
        timeLimitMs: 1000,
        blocks: [
          p('当前目录下有文本文件 `sales.txt`。第一行是记录数 N，接下来 N 行每行是“商品名 数量 单价”。请计算每种商品的销售额（数量 × 单价），按销售额从高到低排序；销售额相同时按商品名字典序升序排序。'),
          h3('输入格式'),
          p('文件 `sales.txt`：第一行一个整数 N（1 ≤ N ≤ 100）；之后 N 行，每行依次为商品名（不含空格，长度不超过 29）、数量（整数）、单价（浮点数）。'),
          h3('输出格式'),
          p('将排序后的结果同时输出到屏幕并写入当前目录的 `report.txt`。每行格式为 `商品名 销售额`，销售额保留两位小数；不输出表头，行末不得有多余空格。'),
          h3('参考给分点'),
          list([
            "文件读取与销售额计算（8 分）",
            "销售额降序、相同按商品名升序（8 分）",
            "浮点计算与两位小数（5 分）",
            "屏幕输出与 report.txt 一致、行末无空格（4 分）",
          ]),
          h3('数据范围'),
          list(['1 ≤ N ≤ 100', '数量与单价均为正数']),
          h3('提示'),
          p('用结构体保存商品名、数量、单价与销售额；计算销售额时注意使用浮点运算；排序可用冒泡或选择排序。判题会同时检查屏幕输出和 `report.txt`。')
        ],
        samples: [
          {"input":"4\nPen 10 2.5\nBook 2 39.9\nBag 1 59.0\nCup 5 6.0\n","output":"Book 79.80\nBag 59.00\nCup 30.00\nPen 25.00","note":"常规排序与两位小数","file":"sales.txt"},
          {"input":"3\nB 2 5.0\nA 1 10.0\nC 5 2.0\n","output":"A 10.00\nB 10.00\nC 10.00","note":"销售额相同时按商品名字典序","file":"sales.txt"},
          {"input":"1\nSolo 3 7.5\n","output":"Solo 22.50","note":"单条记录边界","file":"sales.txt"},
        ],
        reference: '读取记录后计算 product = quantity × price，按销售额降序、商品名升序排序；遍历排序后的数组，分别向标准输出与 report.txt 写入 `%s %.2f` 格式的记录。',
        referenceCode: String.raw`#include <stdio.h>
#include <string.h>

struct Sale {
    char name[30];
    int qty;
    double price;
    double total;
};

int main(void) {
    FILE *in = fopen("sales.txt", "r");
    FILE *out;
    struct Sale a[100], t;
    int n, i, j;
    if (in == NULL) return 1;
    if (fscanf(in, "%d", &n) != 1) { fclose(in); return 1; }
    for (i = 0; i < n; i++) {
        if (fscanf(in, "%29s %d %lf", a[i].name, &a[i].qty, &a[i].price) != 3) { n = i; break; }
        a[i].total = a[i].qty * a[i].price;
    }
    fclose(in);
    for (i = 0; i < n - 1; i++)
        for (j = i + 1; j < n; j++)
            if (a[i].total < a[j].total || (a[i].total == a[j].total && strcmp(a[i].name, a[j].name) > 0)) {
                t = a[i]; a[i] = a[j]; a[j] = t;
            }
    out = fopen("report.txt", "w");
    if (out == NULL) return 1;
    for (i = 0; i < n; i++) {
        printf("%s %.2f\n", a[i].name, a[i].total);
        fprintf(out, "%s %.2f\n", a[i].name, a[i].total);
    }
    fclose(out);
    return 0;
}`,
        starter: String.raw`#include <stdio.h>
#include <string.h>

struct Sale {
    char name[30];
    int qty;
    double price;
    double total;
};

int main(void) {
    /* TODO: 从 sales.txt 读入、排序、输出到屏幕和 report.txt */
    return 0;
}`,
        testCount: 10
      },
      {
        id: 'n5', num: 'N5', title: '有序链表插入', score: 20, difficulty: '中等+',
        tags: ['链表', 'malloc', '指针', '有序插入'],
        timeLimitMs: 1000,
        blocks: [
          p('输入一个非降序排列的整数序列，用尾插法建立单链表；再输入一个整数 x，把 x 插入到链表中，使链表仍然非降序，且 x 插入在已有的相同元素之后。'),
          h3('输入格式'),
          p('第一行一个整数 n（0 ≤ n ≤ 100），表示初始元素个数；第二行 n 个整数（非降序）；第三行一个整数 x。当 n = 0 时，第二行为空行。'),
          h3('输出格式'),
          p('按链表顺序输出所有元素，相邻整数之间用一个空格分隔，行末不得有空格。'),
          h3('参考给分点'),
          list([
            "尾插法建表（5 分）",
            "寻找插入位置：相同元素之后（8 分）",
            "空表、表头、表尾边界（5 分）",
            "输出格式（2 分）",
          ]),
          h3('数据范围'),
          list(['0 ≤ n ≤ 100', '元素在 int 范围内']),
          h3('提示'),
          p('先用尾插法创建初始链表；插入时维护前驱指针 pre，找到第一个大于 x 的结点；若不存在则插入到表尾。插入位置在已有相等元素之后。')
        ],
        samples: [
          {"input":"5\n1 2 2 5 8\n2\n","output":"1 2 2 2 5 8","note":"相同元素之后插入"},
          {"input":"0\n\n5\n","output":"5","note":"空表插入"},
          {"input":"3\n1 3 5\n7\n","output":"1 3 5 7","note":"插入到表尾"},
        ],
        reference: '建立 head 与 tail，尾插法建表。插入 x 时，从 head 开始比较：只要当前结点值小于或等于 x 就继续后移，最终插入到第一个大于 x 的结点之前；若所有结点都不大于 x，则接在表尾。',
        referenceCode: String.raw`#include <stdio.h>
#include <stdlib.h>

typedef struct Node { int data; struct Node *next; } Node;

Node *insert_sorted(Node *head, int x) {
    Node *newp = (Node *)malloc(sizeof(Node));
    Node *p = head, *pre = NULL;
    if (newp == NULL) return head;
    newp->data = x;
    newp->next = NULL;
    while (p != NULL && p->data <= x) { pre = p; p = p->next; }
    if (pre == NULL) { newp->next = head; return newp; }
    pre->next = newp;
    newp->next = p;
    return head;
}

int main(void) {
    Node *head = NULL, *tail = NULL, *p;
    int n, i, x, first = 1;
    if (scanf("%d", &n) != 1) return 0;
    for (i = 0; i < n; i++) {
        if (scanf("%d", &x) != 1) break;
        p = (Node *)malloc(sizeof(Node));
        if (p == NULL) break;
        p->data = x; p->next = NULL;
        if (head == NULL) head = tail = p;
        else { tail->next = p; tail = p; }
    }
    if (scanf("%d", &x) == 1) head = insert_sorted(head, x);
    for (p = head; p != NULL; p = p->next) {
        if (!first) putchar(' ');
        printf("%d", p->data);
        first = 0;
    }
    putchar('\n');
    return 0;
}`,
        starter: String.raw`#include <stdio.h>
#include <stdlib.h>

typedef struct Node {
    int data;
    struct Node *next;
} Node;

int main(void) {
    /* TODO: 建表、插入、输出 */
    return 0;
}`,
        testCount: 10
      }
    ]
  });
})();
