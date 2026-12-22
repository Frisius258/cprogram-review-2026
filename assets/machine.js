/* 2026 Fall 机考预测卷：以完整程序 + 标准输入/输出为主，M4 额外考查文件操作。
   机考历年试题未公开，本题集依据课程编程题、指针专题与实验风格编制。 */
(() => {
  const p = (text) => ({ type: 'p', text });
  const h3 = (text) => ({ type: 'h3', text });
  const list = (items, ordered = false) => ({ type: 'list', ordered, items });
  const note = (title, text = '', items = null) => ({ type: 'callout', kind: 'tip', title, text, items });

  window.EXAMS = window.EXAMS || {};
  window.EXAMS.machine = {
    id: 'machine',
    label: 'A',
    title: '2026 Fall 机考预测卷（A）',
    subtitle: '5 道完整程序题，支持本地判题，覆盖数组、字符串、结构体、文件与链表',
    minutes: 120,
    total: 100,
    confidence: '机考历年试题未公开；本卷为依据课程要求编制的模拟题',
    note: '机考或上机题通常以完整程序为主：从标准输入读取数据，并向标准输出写入结果。除 M4 外，本题集均使用标准输入输出；M4 需要读写当前目录下的文件。建议限时 120 分钟；若以基础训练为主，可先完成 M1–M3。',
    rules: [
      '使用 C 语言（C11），不得调用系统命令或网络。',
      '输出必须与题目要求完全一致；大小写、空格、换行与小数位均计入评分。',
      'M4 会同时检查屏幕输出和 result.txt；判题时会自动创建 scores.txt。',
      '代码保存在本机浏览器中，刷新页面不会丢失。',
      '判题只运行所提交的代码：本地服务模式使用本机 gcc，静态托管模式使用浏览器内编译器；不得提交具有破坏性的程序。'
    ],
    problems: [
      {
        id: 'm1', num: 'M1', title: '区间素数', score: 15, difficulty: '基础',
        tags: ['循环', '函数', '素数', '格式控制'],
        timeLimitMs: 1500,
        blocks: [
          p('输入两个整数 L 和 R，输出闭区间 [L, R] 内的所有素数。'),
          h3('输入格式'),
          p('一行两个整数 L 和 R（2 ≤ L ≤ R ≤ 100000）。'),
          h3('输出格式'),
          p('按从小到大的顺序输出所有素数，每行最多 5 个，整数之间用一个空格分隔；所有素数输出完毕后，另起一行输出 `count=总数`。若区间内没有素数，直接输出 `count=0`。行末不得有空格。'),
          h3('参考给分点'),
          list([
            "素数判定：is_prime 函数及 2 的边界（5 分）",
            "区间遍历、素数计数与无解处理（4 分）",
            "每行最多 5 个、空格与换行控制（4 分）",
            "输出格式：末行 count=总数（2 分）",
          ]),
          h3('数据范围'),
          list(['2 ≤ L ≤ R ≤ 100000', '时间限制 1.5 秒']),
          h3('提示'),
          p('先写一个 `is_prime` 函数；遍历区间时用 `count % 5` 控制换行。注意 1 不是素数，2 是最小的素数。')
        ],
        samples: [
          {"input":"10 30\n","output":"11 13 17 19 23\n29\ncount=6","note":"常规区间：素数、计数与每行 5 个的换行"},
          {"input":"2 2\n","output":"2\ncount=1","note":"下界单点：2 是最小素数"},
          {"input":"14 16\n","output":"count=0","note":"无素数区间"},
        ],
        reference: '用试除法判断每个数是否为素数：从 2 到 sqrt(n) 逐个试除；若没有因子则是素数。输出时用计数器 count 控制每行 5 个，最后输出总数。',
        referenceCode: String.raw`#include <stdio.h>

int is_prime(int n) {
    int i;
    if (n < 2) return 0;
    for (i = 2; i * i <= n; i++)
        if (n % i == 0) return 0;
    return 1;
}

int main(void) {
    int L, R, count = 0, i;
    if (scanf("%d%d", &L, &R) != 2) return 0;
    for (i = L; i <= R; i++) {
        if (is_prime(i)) {
            if (count % 5 != 0) putchar(' ');
            printf("%d", i);
            count++;
            if (count % 5 == 0) putchar('\n');
        }
    }
    if (count % 5 != 0) putchar('\n');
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
        id: 'm2', num: 'M2', title: '矩阵转置与对角线', score: 20, difficulty: '基础+',
        tags: ['二维数组', '矩阵', '循环'],
        timeLimitMs: 1000,
        blocks: [
          p('输入一个 m 行 n 列的整数矩阵，输出它的转置矩阵。如果矩阵是方阵（m == n），再输出两条对角线上元素之和。'),
          h3('输入格式'),
          p('第一行两个整数 m、n（1 ≤ m, n ≤ 10）；接下来 m 行，每行 n 个整数。'),
          h3('输出格式'),
          p('输出 n 行、每行 m 个整数，表示转置矩阵；同一行整数之间用一个空格分隔，行末不得有空格。'),
          p('如果 m == n，在转置矩阵之后另起一行输出 `diag1=主对角线之和 diag2=副对角线之和`（按原矩阵计算）。'),
          h3('参考给分点'),
          list([
            "转置矩阵的坐标映射与输出（8 分）",
            "方阵判定与两条对角线求和（7 分）",
            "1×1、非方阵等边界处理（3 分）",
            "空格与换行格式（2 分）",
          ]),
          h3('数据范围'),
          list(['1 ≤ m, n ≤ 10', '矩阵元素绝对值不超过 1000']),
          h3('提示'),
          p('转置矩阵的第 j 行第 i 列是原矩阵的 a[i][j]。对角线判断仅当行数等于列数时进行。')
        ],
        samples: [
          {"input":"2 3\n1 2 3\n4 5 6\n","output":"1 4\n2 5\n3 6","note":"非方阵：只输出转置"},
          {"input":"3 3\n1 2 3\n4 5 6\n7 8 9\n","output":"1 4 7\n2 5 8\n3 6 9\ndiag1=15 diag2=15","note":"方阵：转置后计算两条对角线"},
          {"input":"1 1\n5\n","output":"5\ndiag1=5 diag2=5","note":"1×1 边界：两条对角线为同一元素"},
        ],
        reference: '按列优先输出即可得到转置矩阵：外层循环 j 从 0 到 n-1，内层循环 i 从 0 到 m-1。若 m==n，再遍历一次计算 a[i][i] 与 a[i][m-1-i] 之和。',
        referenceCode: String.raw`#include <stdio.h>

int main(void) {
    int m, n, i, j, a[10][10];
    if (scanf("%d%d", &m, &n) != 2) return 0;
    for (i = 0; i < m; i++)
        for (j = 0; j < n; j++)
            scanf("%d", &a[i][j]);

    for (j = 0; j < n; j++) {
        for (i = 0; i < m; i++) {
            if (i) putchar(' ');
            printf("%d", a[i][j]);
        }
        putchar('\n');
    }

    if (m == n) {
        int s1 = 0, s2 = 0;
        for (i = 0; i < m; i++) {
            s1 += a[i][i];
            s2 += a[i][m - 1 - i];
        }
        printf("diag1=%d diag2=%d\n", s1, s2);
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
        id: 'm3', num: 'M3', title: '单词整理', score: 20, difficulty: '中等',
        tags: ['字符串', '字符数组', '指针', 'ctype'],
        timeLimitMs: 1000,
        blocks: [
          p('输入一行只包含英文字母和空格的文本（首尾没有空格，单词之间可能有多个连续空格）。请把每个单词整理为“首字母大写、其余字母小写”，并统计单词数、字母数和最长的单词。'),
          h3('输入格式'),
          p('一行英文文本，长度不超过 200，只含字母和空格；首尾没有空格；单词之间可能有多个空格。'),
          h3('输出格式'),
          p('第一行：整理后的文本，<strong>保持原来的空格数量和位置</strong>。'),
          p('第二行：`words=单词数 letters=字母数`。'),
          p('第三行：`longest=最长的单词`；最长的单词按整理后的形式输出；若有多个等长，输出最先出现的一个。'),
          h3('参考给分点'),
          list([
            "单词切分、首字母大写与其余小写（7 分）",
            "保留原空格数量与位置（5 分）",
            "单词数、字母数统计（4 分）",
            "最长单词及并列时取最先出现者（4 分）",
          ]),
          h3('数据范围'),
          list(['输入至少包含一个单词', '所有字符均为英文字母或空格']),
          h3('提示'),
          p('可以用 `fgets` 读整行并去掉结尾换行；扫描字符时用一个变量标记当前是否在单词内。要注意输入中的连续空格必须原样保留。'),
          note('格式说明', '输出中的多个空格具有语义；不得使用 `scanf("%s")` 读入后再以单个空格重构。')
        ],
        samples: [
          {"input":"hELLO   wORLD this IS a Test\n","output":"Hello   World This Is A Test\nwords=6 letters=21\nlongest=Hello","note":"大小写、连续空格、最长词并列"},
          {"input":"one   two  THREE\n","output":"One   Two  Three\nwords=3 letters=11\nlongest=Three","note":"连续空格与大小写"},
          {"input":"longestword short word\n","output":"Longestword Short Word\nwords=3 letters=20\nlongest=Longestword","note":"最长词唯一"},
        ],
        reference: '遍历每个字符：遇到字母就处理当前单词，第一个字母转大写，其余转小写；遇到空格就原样复制。处理单词时统计长度、字母数，并在单词结束时更新最长单词。',
        referenceCode: String.raw`#include <stdio.h>
#include <string.h>
#include <ctype.h>

int main(void) {
    char line[205], out[205], longest[205] = "";
    int i = 0, o = 0, words = 0, letters = 0, maxLen = 0;
    size_t len;

    if (!fgets(line, sizeof(line), stdin)) return 0;
    len = strlen(line);
    if (len > 0 && line[len - 1] == '\n') line[len - 1] = '\0';
    if (len > 1 && line[len - 2] == '\r') line[len - 2] = '\0';

    while (line[i] != '\0') {
        if (isalpha((unsigned char)line[i])) {
            int start = o, j = 0;
            while (isalpha((unsigned char)line[i])) {
                char c = (char)tolower((unsigned char)line[i]);
                out[o++] = (j == 0) ? (char)toupper((unsigned char)c) : c;
                i++;
                j++;
                letters++;
            }
            words++;
            if (j > maxLen) {
                maxLen = j;
                strncpy(longest, out + start, (size_t)j);
                longest[j] = '\0';
            }
        } else {
            out[o++] = line[i++];
        }
    }
    out[o] = '\0';
    printf("%s\n", out);
    printf("words=%d letters=%d\n", words, letters);
    printf("longest=%s\n", longest);
    return 0;
}`,
        starter: String.raw`#include <stdio.h>
#include <string.h>
#include <ctype.h>

int main(void) {
    char line[205];
    fgets(line, sizeof(line), stdin);
    /* TODO */
    return 0;
}`,
        testCount: 10
      },
      {
        id: 'm4', num: 'M4', title: '学生成绩文件', score: 25, difficulty: '中等',
        tags: ['结构体', '文件', '排序', '格式化输出'],
        timeLimitMs: 1000,
        blocks: [
          p('当前目录下有一个文本文件 `scores.txt`。第一行是学生人数 N，接下来 N 行每行是“学号 姓名 语文 数学 英语”，各科成绩为整数。请按总分从高到低排序；总分相同时按学号从小到大排序。'),
          h3('输入格式'),
          p('文件 `scores.txt`：第一行一个整数 N（1 ≤ N ≤ 100）；之后 N 行，每行依次为学号（整数）、姓名（不含空格的字符串，长度不超过 19）、语文/数学/英语成绩（0–100 的整数）。'),
          h3('输出格式'),
          p('把排序后的每条记录输出到屏幕，同时也写入当前目录的 `result.txt`。每条记录一行：'),
          p('`学号 姓名 总分 平均分`'),
          p('其中平均分保留两位小数；不输出表头，行末不得有多余空格。'),
          h3('参考给分点'),
          list([
            "文件读取与结构体数组存储（7 分）",
            "总分、平均分计算及两位小数（6 分）",
            "总分降序、总分相同按学号升序排序（7 分）",
            "屏幕输出与 result.txt 同步写入（5 分）",
          ]),
          h3('数据范围'),
          list(['1 ≤ N ≤ 100', '三科成绩均为 0–100']),
          h3('提示'),
          p('用 `struct` 保存每条记录，计算总分与平均分；排序可用冒泡或选择排序；读取和写文件时记得检查 `fopen` 返回值并 `fclose`。判题会同时检查屏幕输出和 `result.txt`。')
        ],
        samples: [
          {"input":"4\n1001 Alice 90 85 80\n1002 Bob 78 92 88\n1003 Carol 95 90 92\n1004 David 70 70 70\n","output":"1003 Carol 277 92.33\n1002 Bob 258 86.00\n1001 Alice 255 85.00\n1004 David 210 70.00","note":"常规排序：总分与平均分","file":"scores.txt"},
          {"input":"2\n1002 Bob 60 70 80\n1001 Alice 80 70 60\n","output":"1001 Alice 210 70.00\n1002 Bob 210 70.00","note":"总分相同按学号升序","file":"scores.txt"},
          {"input":"1\n3001 Solo 100 100 100\n","output":"3001 Solo 300 100.00","note":"单条记录边界","file":"scores.txt"},
        ],
        reference: '定义结构体保存学号、姓名、总分、平均分。从 scores.txt 读入后两重循环排序（总分降序，总分相同按学号升序），然后同时向 stdout 和 result.txt 输出。',
        referenceCode: String.raw`#include <stdio.h>
#include <string.h>

struct Student {
    int id;
    char name[20];
    int total;
    double avg;
};

int main(void) {
    FILE *in = fopen("scores.txt", "r");
    FILE *out;
    struct Student a[100], t;
    int n, i, j, c, m, e;

    if (in == NULL) return 1;
    if (fscanf(in, "%d", &n) != 1) { fclose(in); return 1; }
    for (i = 0; i < n; i++) {
        if (fscanf(in, "%d %19s %d %d %d", &a[i].id, a[i].name, &c, &m, &e) != 5) {
            n = i;
            break;
        }
        a[i].total = c + m + e;
        a[i].avg = a[i].total / 3.0;
    }
    fclose(in);

    for (i = 0; i < n - 1; i++) {
        for (j = i + 1; j < n; j++) {
            if (a[i].total < a[j].total ||
                (a[i].total == a[j].total && a[i].id > a[j].id)) {
                t = a[i];
                a[i] = a[j];
                a[j] = t;
            }
        }
    }

    out = fopen("result.txt", "w");
    if (out == NULL) return 1;
    for (i = 0; i < n; i++) {
        printf("%d %s %d %.2f\n", a[i].id, a[i].name, a[i].total, a[i].avg);
        fprintf(out, "%d %s %d %.2f\n", a[i].id, a[i].name, a[i].total, a[i].avg);
    }
    fclose(out);
    return 0;
}`,
        starter: String.raw`#include <stdio.h>
#include <string.h>

struct Student {
    int id;
    char name[20];
    int total;
    double avg;
};

int main(void) {
    /* TODO: 从 scores.txt 读入、排序、输出到屏幕和 result.txt */
    return 0;
}`,
        testCount: 10
      },
      {
        id: 'm5', num: 'M5', title: '链表筛选与逆置', score: 20, difficulty: '中等+',
        tags: ['链表', 'malloc/free', '指针', '逆置'],
        timeLimitMs: 1000,
        blocks: [
          p('从键盘读入若干个整数（以 -1 结束，-1 不进入链表），用尾插法建立单链表。删除链表中所有能被 3 整除的结点，再将剩余链表原地逆置。'),
          h3('输入格式'),
          p('一行若干个整数，最后一个数为 -1。'),
          h3('输出格式'),
          p('第一行输出 `count=剩余结点数`。'),
          p('第二行按逆置后的顺序输出剩余结点的值，相邻整数之间用一个空格分隔；若链表为空，第二行输出 `empty`。'),
          h3('参考给分点'),
          list([
            "尾插法建立单链表（5 分）",
            "删除能被 3 整除的结点并释放内存（7 分）",
            "链表原地逆置（5 分）",
            "空表、计数与输出格式（3 分）",
          ]),
          h3('数据范围'),
          list(['输入整数个数不超过 1000', '0 也能被 3 整除，也要删除']),
          h3('提示'),
          p('链表结点用 `malloc` 分配；删除时保存 next 再 `free`；逆置用 pre/cur/next 三个指针。不得先存入数组再输出，本题旨在考查链表操作。')
        ],
        samples: [
          {"input":"12 5 9 7 15 8 -1\n","output":"count=3\n8 7 5","note":"删除能被 3 整除的结点并逆置"},
          {"input":"3 6 9 -1\n","output":"count=0\nempty","note":"所有结点都被删除，输出空表"},
          {"input":"-1\n","output":"count=0\nempty","note":"空输入边界"},
        ],
        reference: '创建时维护 head/tail；遍历删除时维护前驱 pre，删除头结点要更新 head；逆置用三指针法；最后遍历计数并输出。',
        referenceCode: String.raw`#include <stdio.h>
#include <stdlib.h>

typedef struct Node {
    int data;
    struct Node *next;
} Node;

Node *create_tail(void) {
    Node *head = NULL, *tail = NULL, *p;
    int x;
    while (scanf("%d", &x) == 1 && x != -1) {
        p = (Node *)malloc(sizeof(Node));
        if (p == NULL) break;
        p->data = x;
        p->next = NULL;
        if (head == NULL) head = tail = p;
        else { tail->next = p; tail = p; }
    }
    return head;
}

Node *delete_multiples(Node *head) {
    Node *p = head, *pre = NULL, *t;
    while (p != NULL) {
        if (p->data % 3 == 0) {
            if (pre == NULL) head = p->next;
            else pre->next = p->next;
            t = p;
            p = p->next;
            free(t);
        } else {
            pre = p;
            p = p->next;
        }
    }
    return head;
}

Node *reverse(Node *head) {
    Node *pre = NULL, *cur = head, *next;
    while (cur != NULL) {
        next = cur->next;
        cur->next = pre;
        pre = cur;
        cur = next;
    }
    return pre;
}

int count_list(Node *head) {
    int n = 0;
    while (head != NULL) { n++; head = head->next; }
    return n;
}

int main(void) {
    Node *head = create_tail(), *p;
    int first = 1;
    head = delete_multiples(head);
    head = reverse(head);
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
    /* TODO: 建表、删除 3 的倍数、逆置、输出 */
    return 0;
}`,
        testCount: 10
      }
    ]
  };
  window.EXAMS.machineSets = window.EXAMS.machineSets || [];
  if (!window.EXAMS.machineSets.includes(window.EXAMS.machine)) {
    window.EXAMS.machineSets.unshift(window.EXAMS.machine);
  }
})();
