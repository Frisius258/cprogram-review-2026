/* 2026 Fall 期末笔试预测卷（C）：精编结构模拟卷。 */
(() => {
  window.EXAMS = window.EXAMS || {};
  window.EXAMS.writtenSets = window.EXAMS.writtenSets || [];
  if (window.EXAMS.written && !window.EXAMS.writtenSets.includes(window.EXAMS.written)) {
    window.EXAMS.writtenSets.push(window.EXAMS.written);
  }

  window.EXAMS.writtenSets.push({
    id: 'writtenC',
    label: 'C',
    title: '2026 Fall 期末笔试预测卷（C）',
    subtitle: '精编结构：23 题 / 100 分 / 120 分钟',
    minutes: 120,
    total: 100,
    confidence: '依据公开试题风格编制，非官方命题',
    note: '本卷为精编预测卷（C）：题量较标准卷压缩，主观题分值相应提高；满分 100 分，建议限时 120 分钟。客观题、读程序与程序填空可自动判分；改错、算法设计与编程题需对照参考答案自评。',
    rationale: [
      '本卷侧重于指针、链表、文件与字符串处理的综合运用，与（A）卷、（B）卷形成难度与题型上的互补。',
      '知识点覆盖：数据类型与表达式、控制结构、数组与字符串、函数与递归、指针、结构体与链表、文件操作、排序与查找。'
    ],
    sections: [
      {
        id: 'wc1', title: '一、单项选择', marks: 24,
        desc: '共 12 题，每题 2 分。每题只有一个正确选项。',
        questions: [
          {
            id: 'wc-s1', type: 'single', marks: 2,
            stem: '执行下列代码后，输出结果是：',
            code: String.raw`unsigned char c = 250;
c += 10;
printf("%d", c);`,
            options: ['4', '260', '10', '0'],
            answer: 0,
            explain: 'unsigned char 通常占 8 位，赋值时按模 256 转换；250+10=260，超出范围后结果为 4。'
          },
          {
            id: 'wc-s2', type: 'single', marks: 2,
            stem: '执行下列代码后，输出结果是：',
            code: String.raw`int a = 10;
printf("%d", a / 3 + a % 3);`,
            options: ['3', '4', '5', '6'],
            answer: 1,
            explain: '10/3 是整数除法，结果为 3；10%3 为 1；相加得 4。'
          },
          {
            id: 'wc-s3', type: 'single', marks: 2,
            stem: '执行下列代码后，输出结果是：',
            code: String.raw`int a[5] = {0};
printf("%d", a[4]);`,
            options: ['0', '4', '5', '不确定'],
            answer: 0,
            explain: '初始化列表只有一个 0，其余元素自动初始化为 0；a[4] 的值为 0。'
          },
          {
            id: 'wc-s4', type: 'single', marks: 2,
            stem: '执行下列代码后，输出结果是：',
            code: String.raw`int x = 4, y;
y = x > 3 ? x * 2 : x + 1;
printf("%d", y);`,
            options: ['5', '8', '9', '4'],
            answer: 1,
            explain: 'x>3 成立，条件表达式取 x*2 的值，即 8。'
          },
          {
            id: 'wc-s5', type: 'single', marks: 2,
            stem: '执行下列代码后，输出结果是：',
            code: String.raw`char c = 'A';
printf("%c", c + 2);`,
            options: ['A', 'B', 'C', '67'],
            answer: 2,
            explain: '\'A\' 的整数值加 2 得 \'C\' 对应的编码；用 `%c` 输出字符 C。'
          },
          {
            id: 'wc-s6', type: 'single', marks: 2,
            stem: '执行下列代码后，输出结果是：',
            code: String.raw`int a[] = {5, 3, 1}, *p = a;
printf("%d", *(p + 2));`,
            options: ['5', '3', '1', '地址值'],
            answer: 2,
            explain: 'p 指向 a[0]；`*(p+2)` 等价于 a[2]，值为 1。'
          },
          {
            id: 'wc-s7', type: 'single', marks: 2,
            stem: '执行下列代码后，输出结果是：',
            code: String.raw`int i;
for (i = 0; i < 5; i++) {
    if (i % 2 == 0) continue;
}
printf("%d", i);`,
            options: ['4', '5', '3', '0'],
            answer: 1,
            explain: 'continue 只结束本轮循环，循环变量仍按 i++ 更新；循环在 i=5 时结束，最终 i 为 5。'
          },
          {
            id: 'wc-s8', type: 'single', marks: 2,
            stem: '执行下列代码后，输出结果是：',
            code: String.raw`int f(int n) {
    return n < 2 ? n : f(n - 1) + f(n - 2);
}
printf("%d", f(5));`,
            options: ['5', '8', '3', '13'],
            answer: 0,
            explain: '按斐波那契递推计算：f(2)=1，f(3)=2，f(4)=3，f(5)=5。'
          },
          {
            id: 'wc-s9', type: 'single', marks: 2,
            stem: '执行下列代码后，输出结果是：',
            code: String.raw`char s[5] = "abcd";
printf("%s", s + 1);`,
            options: ['abcd', 'bcd', 'cd', 'abc'],
            answer: 1,
            explain: '`s+1` 指向字符 \'b\'；从该地址输出字符串得到 bcd。'
          },
          {
            id: 'wc-s10', type: 'single', marks: 2,
            stem: '若当前目录下不存在文件 no.txt，执行下列代码后输出结果是：',
            code: String.raw`FILE *fp = fopen("no.txt", "r");
printf("%s", fp == NULL ? "NULL" : "OK");`,
            options: ['NULL', 'OK', '0', '编译错误'],
            answer: 0,
            explain: '`fopen` 失败时返回 NULL；条件表达式选择输出 NULL。'
          },
          {
            id: 'wc-s11', type: 'single', marks: 2,
            stem: '执行下列代码后，输出结果是：',
            code: String.raw`struct { int x; char c; } s = {10, 'A'};
printf("%d", s.c);`,
            options: ['65', "'A'", '10', '0'],
            answer: 0,
            explain: '字符常量 \'A\' 的编码值为 65；用 `%d` 按整数输出。'
          },
          {
            id: 'wc-s12', type: 'single', marks: 2,
            stem: '执行下列代码后，输出结果是：',
            code: String.raw`char *p = "hello";
p++;
printf("%s", p);`,
            options: ['hello', 'ello', 'h', 'hello 的地址'],
            answer: 1,
            explain: 'p 指向字符串首字符，自增后指向 \'e\'，从该位置输出字符串得到 ello。'
          }
        ]
      },
      {
        id: 'wc2', title: '二、多项选择', marks: 6,
        desc: '共 3 题，每题 2 分。每题有一个或多个正确选项，全部选对得满分。',
        questions: [
          {
            id: 'wc-m1', type: 'multi', marks: 2,
            stem: '关于 printf 与 scanf 的格式说明，下列说法正确的有：',
            options: ['`printf("%f", x)` 中 x 应为 double 或 float', '`scanf("%d", &x)` 中 x 应为 int 类型', '`printf("%s", "abc")` 可以输出字符串常量', '`scanf("%f", &x)` 可用于输入 double 类型变量'],
            answer: [0, 1, 2],
            explain: 'printf 的 `%f` 对应 double（float 会自动提升）；scanf 的 `%f` 对应 float*，输入 double 应使用 `%lf`。'
          },
          {
            id: 'wc-m2', type: 'multi', marks: 2,
            stem: '关于变量的存储类型与生存期，下列说法正确的有：',
            options: ['自动局部变量在离开其所在块时释放', '静态局部变量在函数多次调用之间保留其值', '全局变量具有静态存储期', 'register 变量可以对其使用取地址运算符 &'],
            answer: [0, 1, 2],
            explain: 'A、B、C 正确。register 变量请求放在寄存器中，不能使用 `&` 取地址。'
          },
          {
            id: 'wc-m3', type: 'multi', marks: 2,
            stem: '关于单链表的基本操作，下列说法正确的有：',
            options: ['头插法把新结点插入到表头，所得顺序与输入顺序相反', '尾插法需要维护尾指针，以保持输入顺序', '删除结点前应先保存其后继指针，避免释放后无法继续遍历', 'free 一个结点后，仍可通过原指针访问其 data 成员'],
            answer: [0, 1, 2],
            explain: 'A、B、C 正确。D 错误：free 后原指针成为悬空指针，不应继续访问其成员。'
          }
        ]
      },
      {
        id: 'wc3', title: '三、读程序写结果', marks: 8,
        desc: '共 2 题，每题 4 分。写出程序运行后屏幕上的输出。',
        questions: [
          {
            id: 'wc-r1', type: 'read', marks: 4,
            stem: '写出下列程序的运行结果。',
            code: String.raw`#include <stdio.h>
int main(void) {
    int a[] = {2, 4, 6, 8};
    int *p = a + 3;
    int s = 0;
    while (p >= a) { s += *p; p--; }
    printf("%d", s);
    return 0;
}`,
            answer: '20',
            accept: ['20'],
            explain: 'p 从 a[3] 开始，依次向前访问 a[3]、a[2]、a[1]、a[0]，累加 8+6+4+2=20；p 递减到 a-1 时循环结束。'
          },
          {
            id: 'wc-r2', type: 'read', marks: 4,
            stem: '写出下列程序的运行结果。',
            code: String.raw`#include <stdio.h>
int f(void) {
    static int x = 1;
    x *= 2;
    return x;
}
int main(void) {
    int i;
    for (i = 0; i < 3; i++) printf("%d", f());
    return 0;
}`,
            answer: '248',
            accept: ['248'],
            explain: '静态局部变量 x 只初始化一次；三次调用依次返回 2、4、8，连续输出即 248。'
          }
        ]
      },
      {
        id: 'wc4', title: '四、程序填空', marks: 12,
        desc: '共 2 题、6 空，每空 2 分。填写适当的表达式或语句，使程序实现指定功能。',
        questions: [
          {
            id: 'wc-f1', type: 'fill', marks: 6,
            stem: '下列函数返回数组 a 中 n 个元素的最大值。填第 (1)–(3) 空；每空只写一条表达式或语句。',
            code: String.raw`int find_max(int a[], int n) {
    int i, max = (1) ;
    for (i = 1; i < n; i++)
        if ( (2) ) max = a[i];
    return (3) ;
}`,
            blanks: [
              { id: 'wc-f1-1', label: '(1)', answer: 'a[0]', accept: ['*a'] },
              { id: 'wc-f1-2', label: '(2)', answer: 'a[i] > max', accept: ['max < a[i]'] },
              { id: 'wc-f1-3', label: '(3)', answer: 'max', accept: [] }
            ],
            explain: '最大值初值取第一个元素；循环中若当前元素更大则更新 max；最后返回 max。'
          },
          {
            id: 'wc-f2', type: 'fill', marks: 6,
            stem: '下列函数用指针把字符串 src 复制到 dst，并补上字符串结束符。填第 (4)–(6) 空。',
            code: String.raw`void my_strcpy(char *dst, char *src) {
    while ( (4) ) {
        *dst = (5) ;
        dst++;
        src++;
    }
    (6) = '\0';
}`,
            blanks: [
              { id: 'wc-f2-1', label: '(4)', answer: '*src != \'\\0\'', accept: ['*src'] },
              { id: 'wc-f2-2', label: '(5)', answer: '*src', accept: [] },
              { id: 'wc-f2-3', label: '(6)', answer: '*dst', accept: [] }
            ],
            explain: '循环直到 src 指向字符串结束符；每次把 *src 赋给 *dst 并同时移动两个指针；循环结束后在 *dst 处补结束符。'
          }
        ]
      },
      {
        id: 'wc5', title: '五、程序改错', marks: 8,
        desc: '指出错误所在行并改正；本题共有三处错误。',
        questions: [
          {
            id: 'wc-c1', type: 'correct', marks: 8,
            stem: '下面的函数旨在返回 3×4 矩阵中所有元素之和。程序中有三处错误，请写出错误行号并改正。',
            code: String.raw`int sum_matrix(int a[3][4]) {        /* 第 1 行 */
    int i, j, s;                      /* 第 2 行 */
    for (i = 0; i <= 3; i++)          /* 第 3 行 */
        for (j = 0; j <= 4; j++)      /* 第 4 行 */
            s += a[i][j];             /* 第 5 行 */
    return s;                         /* 第 6 行 */
}                                     /* 第 7 行 */`,
            reference: '错误 1（第 2 行）：s 未初始化，应改为 `int i, j, s = 0;`。\n错误 2（第 3 行）：行下标应为 0..2，应改为 `for (i = 0; i < 3; i++)`。\n错误 3（第 4 行）：列下标应为 0..3，应改为 `for (j = 0; j < 4; j++)`。',
            rubric: ['指出 s 未初始化并置为 0', '行循环上界应为 i < 3', '列循环上界应为 j < 4']
          }
        ]
      },
      {
        id: 'wc6', title: '六、算法设计', marks: 10,
        desc: '写出算法思想，并用 C 语言实现；最后说明时间与额外空间复杂度。',
        questions: [
          {
            id: 'wc-d1', type: 'design', marks: 10,
            stem: '给定一个字符串 s，删除其中所有连续重复的字符，只保留一个；要求原地完成。例如 `aaabbbcc` 处理后为 `abc`。\n要求：（1）说明算法思想（3 分）；（2）实现 `void remove_adjacent_duplicates(char *s)`（4 分）；（3）分析时间复杂度与额外空间复杂度（3 分）。',
            reference: '算法思想：使用读指针 p 与写指针 q。先保留首字符，令 p 与 q 都指向第二个字符；p 依次扫描原串，若 *p 与当前已保留的最后一个字符（*(q-1)）不同，就把 *p 写入 *q 并后移 q；否则跳过。扫描结束后在 *q 处补 \\0。',
            referenceCode: String.raw`void remove_adjacent_duplicates(char *s) {
    char *p, *q;
    if (s == NULL || *s == '\0') return;
    p = s + 1;
    q = s + 1;
    while (*p) {
        if (*p != *(q - 1)) {
            *q = *p;
            q++;
        }
        p++;
    }
    *q = '\0';
}`,
            sampleLabels: { input: '调用', output: '处理后' },
            samples: [
              { note: '只删除连续重复字符', input: 's = "aaabbbcc"', output: '"abc"' },
              { note: '不删除所有重复字符', input: 's = "abba"', output: '"aba"' }
            ],
            rubric: ['写出读、写双指针与比较规则（3 分）', '函数实现正确并处理空串（4 分）', '时间复杂度 O(n)、额外空间 O(1)（3 分）']
          }
        ]
      },
      {
        id: 'wc7', title: '七、编程', marks: 32,
        desc: '按给定的函数原型完成程序；注意边界、指针与文件操作。',
        questions: [
          {
            id: 'wc-p1', type: 'program', marks: 16,
            stem: '程序从键盘读入一组整数（以 -1 结束），用尾插法建立单链表；随后读入一个整数 x，删除链表中所有值为 x 的结点，再将链表原地逆置。请完成 `create_tail`、`delete_all` 与 `reverse` 三个函数。',
            code: String.raw`#include <stdio.h>
#include <stdlib.h>

typedef struct Node { int data; struct Node *next; } Node;

Node *create_tail(void);
Node *delete_all(Node *head, int x);
Node *reverse(Node *head);

int count_list(Node *head) {
    int n = 0;
    while (head != NULL) { n++; head = head->next; }
    return n;
}

int main(void) {
    Node *head = create_tail(), *p;
    int x;
    if (scanf("%d", &x) != 1) x = 0;
    head = delete_all(head, x);
    head = reverse(head);
    printf("count=%d\n", count_list(head));
    for (p = head; p != NULL; p = p->next) printf("%d ", p->data);
    printf("\n");
    return 0;
}`,
            reference: 'create_tail 由 head/tail 维护尾插法；delete_all 遍历时维护前驱指针，删除头结点时更新 head，删除每个结点后 free；reverse 使用 pre/cur/next 三指针原地逆置。',
            referenceCode: String.raw`Node *create_tail(void) {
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

Node *delete_all(Node *head, int x) {
    Node *p = head, *pre = NULL, *t;
    while (p != NULL) {
        if (p->data == x) {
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
}`,
            sampleLabels: { output: '屏幕输出' },
            samples: [
              {
                note: '删除所有 2 后逆置；每个数字后有一个空格',
                input: '2 1 2 3 2 -1 2',
                output: `count=2
3 1 `
              },
              {
                note: 'x 不存在时只逆置；每个数字后有一个空格',
                input: '1 2 3 -1 4',
                output: `count=3
3 2 1 `
              }
            ],
            rubric: ['create_tail：尾插法与结束条件正确（6 分）', 'delete_all：删除头及各位置、释放内存、返回新 head（5 分）', 'reverse：三指针原地逆置（5 分）']
          },
          {
            id: 'wc-p2', type: 'program', marks: 16,
            stem: '当前目录下有文本文件 `c_data.txt`，其中存放若干整数（以空白分隔，个数不超过 100）。请完成 `read_data`、`sort_desc` 与 `save_data` 三个函数，使 main 能读入数据、降序排序并写入 `c_sorted.txt`。',
            code: String.raw`#include <stdio.h>

int read_data(char *filename, int a[]);
void sort_desc(int a[], int n);
int save_data(char *filename, int a[], int n);

int main(void) {
    int a[100], n;
    n = read_data("c_data.txt", a);
    sort_desc(a, n);
    printf("count=%d\n", n);
    printf("saved=%d\n", save_data("c_sorted.txt", a, n));
    return 0;
}`,
            reference: 'read_data 以读模式打开文件，循环 fscanf 直到结束，返回读入个数，打开失败返回 0；sort_desc 用冒泡或选择排序按降序排列；save_data 以写模式打开文件，每行写入一个整数，关闭文件并返回 n。',
            referenceCode: String.raw`int read_data(char *filename, int a[]) {
    FILE *fp = fopen(filename, "r");
    int n = 0;
    if (fp == NULL) return 0;
    while (n < 100 && fscanf(fp, "%d", &a[n]) == 1) n++;
    fclose(fp);
    return n;
}

void sort_desc(int a[], int n) {
    int i, j, t;
    for (i = 0; i < n - 1; i++)
        for (j = i + 1; j < n; j++)
            if (a[i] < a[j]) { t = a[i]; a[i] = a[j]; a[j] = t; }
}

int save_data(char *filename, int a[], int n) {
    FILE *fp = fopen(filename, "w");
    int i;
    if (fp == NULL) return 0;
    for (i = 0; i < n; i++) fprintf(fp, "%d\n", a[i]);
    fclose(fp);
    return n;
}`,
            sampleLabels: { input: '文件 c_data.txt', output: '屏幕输出' },
            samples: [
              {
                note: '读取、降序排序并写入 c_sorted.txt',
                input: '3 8 1 8 5',
                output: `count=5
saved=5`,
                file: 'c_sorted.txt',
                fileOutput: `8
8
5
3
1`
              },
              {
                note: '含重复与负数',
                input: '-2 7 0 7',
                output: `count=4
saved=4`,
                file: 'c_sorted.txt',
                fileOutput: `7
7
0
-2`
              }
            ],
            rubric: ['read_data：文件模式、循环读取、计数与失败处理（6 分）', 'sort_desc：降序排序正确（4 分）', 'save_data：写入格式、关闭文件与返回计数（6 分）']
          }
        ]
      }
    ]
  });
})();
