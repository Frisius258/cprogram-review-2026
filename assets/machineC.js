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
    subtitle: '5 道完整程序题 · 本地判题 · 自幂数、矩阵旋转、变位词、工资文件、链表去重',
    minutes: 120,
    total: 100,
    confidence: '机考历年试题未公开；本卷为依据课程要求编制的模拟题',
    note: '机考或上机题通常以完整程序为主：从标准输入读取数据，并向标准输出写入结果。除 P4 外，本题集均使用标准输入输出；P4 需要读写当前目录下的文件。建议限时 120 分钟；若以基础训练为主，可先完成 P1–P3。',
    rules: [
      '使用 C 语言（C11），不得调用系统命令或网络。',
      '输出必须与题目要求完全一致；大小写、空格、换行与小数位均计入评分。',
      'P4 会同时检查屏幕输出和 salary.txt；判题时会自动创建 employees.txt。',
      '代码保存在本机浏览器中，刷新页面不会丢失。',
      '判题只运行所提交的代码：本地服务模式使用本机 gcc，静态托管模式使用浏览器内编译器；不得提交具有破坏性的程序。'
    ],
    problems: [
      {
        id: 'p1', num: 'P1', title: '自幂数', score: 15, difficulty: '基础',
        tags: ['函数', '循环', '整数运算'],
        timeLimitMs: 1500,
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
          list(['100 ≤ L ≤ R ≤ 999999', '时间限制 1.5 秒']),
          h3('提示'),
          p('先求位数 d，再对每一位求 d 次幂并累加。由于 0 的 0 次幂未定义，求幂时从 1 开始连乘；对于当前范围，最高位不会为 0。')
        ],
        samples: [
          {"input":"100 500\n","output":"153\n370\n371\n407\ncount=4","note":"常规区间"},
          {"input":"150 160\n","output":"153\ncount=1","note":"单个自幂数"},
          {"input":"500 550\n","output":"count=0","note":"无自幂数区间"},
        ],
        reference: '对区间内每个数，先统计位数 d，再逐位提取数字并计算 digit^d，最后比较累加和与原数是否相等。',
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
        id: 'p2', num: 'P2', title: '矩阵顺时针旋转', score: 20, difficulty: '基础+',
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
          p('原矩阵 a[i][j] 旋转后位于新矩阵的 b[j][m-1-i]（0 起始下标）。也可以按列从下到上输出原矩阵：外层枚举列 j，内层枚举行 i 从 m-1 到 0。')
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
        id: 'p3', num: 'P3', title: '变位词判断', score: 20, difficulty: '基础+',
        tags: ['字符串', '字符计数', '数组'],
        timeLimitMs: 1000,
        blocks: [
          p('若两个字符串长度相同，且每个字母（区分大小写）在两个字符串中出现的次数都相同，则称它们为变位词。输入两个仅含小写字母的字符串，判断是否为变位词。'),
          h3('输入格式'),
          p('一行两个字符串，以空格分隔；字符串仅含小写字母，长度不超过 100。'),
          h3('输出格式'),
          p('若为变位词输出 `YES`，否则输出 `NO`。'),
          h3('参考给分点'),
          list([
            "26 个字母的计数与比较（8 分）",
            "长度不同、字符频次不同时输出 NO（5 分）",
            "长度相同且频次相同时输出 YES（4 分）",
            "输入读取与边界（3 分）",
          ]),
          h3('数据范围'),
          list(['1 ≤ 字符串长度 ≤ 100', '字符均为小写英文字母']),
          h3('提示'),
          p('用长度为 26 的计数器统计第一个字符串中每个字母的出现次数，再遍历第二个字符串做减法；最后检查所有计数是否均为 0。')
        ],
        samples: [
          {"input":"listen silent\n","output":"YES","note":"字母重排后相同"},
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
    printf("YES\n");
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
        id: 'p4', num: 'P4', title: '员工工资文件', score: 25, difficulty: '中等',
        tags: ['结构体', '文件', '排序', '条件计算'],
        timeLimitMs: 1000,
        blocks: [
          p('当前目录下有文本文件 `employees.txt`。第一行是员工人数 N，接下来 N 行每行是“工号 姓名 工时 时薪”。工时不超过 40 的部分按正常时薪计算；超过 40 的部分按 1.5 倍时薪计算。请计算每位员工的工资，按工资从高到低排序；工资相同时按工号升序排序。'),
          h3('输入格式'),
          p('文件 `employees.txt`：第一行一个整数 N（1 ≤ N ≤ 100）；之后 N 行，每行依次为工号（整数）、姓名（不含空格的字符串，长度不超过 29）、工时（整数）、时薪（浮点数）。'),
          h3('输出格式'),
          p('将排序后的结果同时输出到屏幕并写入当前目录的 `salary.txt`。每行格式为 `工号 姓名 工资`，工资保留两位小数；不输出表头，行末不得有多余空格。'),
          h3('参考给分点'),
          list([
            "正常工时与加班工资计算，含 40 小时边界（8 分）",
            "按工资降序、相同按工号升序排序（8 分）",
            "文件读取与结构体存储（5 分）",
            "屏幕输出与 salary.txt 一致、行末无空格（4 分）",
          ]),
          h3('数据范围'),
          list(['1 ≤ N ≤ 100', '工时、时薪均为非负值']),
          h3('提示'),
          p('加班工资的计算：若 hours ≤ 40，pay = hours × rate；否则 pay = 40 × rate + (hours - 40) × rate × 1.5。判题会同时检查屏幕输出和 `salary.txt`。')
        ],
        samples: [
          {"input":"4\n1001 Alice 40 20.0\n1002 Bob 45 10.0\n1003 Carol 30 25.0\n1004 David 50 12.0\n","output":"1001 Alice 800.00\n1003 Carol 750.00\n1004 David 660.00\n1002 Bob 475.00","note":"常规工资排序","file":"employees.txt"},
          {"input":"3\n1003 C 10 10.0\n1001 A 5 20.0\n1002 B 20 5.0\n","output":"1001 A 100.00\n1002 B 100.00\n1003 C 100.00","note":"工资相同时按工号升序","file":"employees.txt"},
          {"input":"2\n2001 X 45 20\n2002 Y 40 25\n","output":"2002 Y 1000.00\n2001 X 950.00","note":"40 小时边界与加班工资","file":"employees.txt"},
        ],
        reference: '读入记录并计算工资；先按工作时长判断是否加班，再按工资降序、工号升序排序；最后输出到标准输出和 salary.txt。',
        referenceCode: String.raw`#include <stdio.h>

struct Emp {
    int id;
    char name[30];
    int hours;
    double rate;
    double pay;
};

int main(void) {
    FILE *in = fopen("employees.txt", "r");
    FILE *out;
    struct Emp a[100], t;
    int n, i, j;
    if (in == NULL) return 1;
    if (fscanf(in, "%d", &n) != 1) { fclose(in); return 1; }
    for (i = 0; i < n; i++) {
        if (fscanf(in, "%d %29s %d %lf", &a[i].id, a[i].name, &a[i].hours, &a[i].rate) != 4) { n = i; break; }
        if (a[i].hours <= 40) a[i].pay = a[i].hours * a[i].rate;
        else a[i].pay = 40 * a[i].rate + (a[i].hours - 40) * a[i].rate * 1.5;
    }
    fclose(in);
    for (i = 0; i < n - 1; i++)
        for (j = i + 1; j < n; j++)
            if (a[i].pay < a[j].pay || (a[i].pay == a[j].pay && a[i].id > a[j].id)) {
                t = a[i]; a[i] = a[j]; a[j] = t;
            }
    out = fopen("salary.txt", "w");
    if (out == NULL) return 1;
    for (i = 0; i < n; i++) {
        printf("%d %s %.2f\n", a[i].id, a[i].name, a[i].pay);
        fprintf(out, "%d %s %.2f\n", a[i].id, a[i].name, a[i].pay);
    }
    fclose(out);
    return 0;
}`,
        starter: String.raw`#include <stdio.h>

struct Emp {
    int id;
    char name[30];
    int hours;
    double rate;
    double pay;
};

int main(void) {
    /* TODO: 从 employees.txt 读入、计算、排序、输出到屏幕和 salary.txt */
    return 0;
}`,
        testCount: 10
      },
      {
        id: 'p5', num: 'P5', title: '链表去重', score: 20, difficulty: '中等+',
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
          p('对每个结点 p，扫描其后的链表，删除所有与 p->data 相同的结点；删除时维护前驱指针并释放内存。由于只保留第一次出现的结点，这个过程中不需要改变 head。')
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
