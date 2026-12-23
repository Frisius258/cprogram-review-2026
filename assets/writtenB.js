/* 2026 Fall 期末笔试预测卷（B）：精编结构模拟卷。 */
(() => {
  window.EXAMS = window.EXAMS || {};
  window.EXAMS.writtenSets = window.EXAMS.writtenSets || [];
  if (window.EXAMS.written && !window.EXAMS.writtenSets.includes(window.EXAMS.written)) {
    window.EXAMS.writtenSets.push(window.EXAMS.written);
  }

  window.EXAMS.writtenSets.push({
    id: 'writtenB',
    label: 'B',
    title: '2026 Fall 期末笔试预测卷（B）',
    subtitle: '精编结构：23 题 / 100 分 / 120 分钟',
    minutes: 120,
    total: 100,
    confidence: '依据公开试题风格编制，非官方命题',
    note: '本卷为精编预测卷（B）：题量较标准卷压缩，主观题分值相应提高；满分 100 分，建议限时 120 分钟。客观题、读程序与程序填空可自动判分；改错、算法设计与编程题需对照参考答案自评。',
    rationale: [
      '精编卷的设置目的是在有限练习时间内覆盖更多核心能力，因此将选择题压缩至 12 道，并将分值向读程序、程序填空、算法设计与编程倾斜。',
      '知识点覆盖：表达式与数据类型、数组与字符串、函数与作用域、指针、结构体与文件、链表、排序与查找。'
    ],
    sections: [
      {
        id: 'wb1', title: '一、单项选择', marks: 24,
        desc: '共 12 题，每题 2 分。每题只有一个正确选项。',
        questions: [
          {
            id: 'wb-s1', type: 'single', marks: 2,
            stem: '下列浮点常量写法中，合法的是：',
            options: ['1.2e3', '.e3', '1.2e', '1.2e+'],
            answer: 0,
            explain: 'e 或 E 之前必须有数字，之后必须是整数。`1.2e3` 合法；`.e3` 缺小数部分数字，`1.2e` 与 `1.2e+` 缺少指数部分的整数。'
          },
          {
            id: 'wb-s2', type: 'single', marks: 2,
            stem: '执行下列代码后，输出结果是：',
            code: String.raw`int a = 5;
float b = 2;
printf("%.1f", a / b);`,
            options: ['2.0', '2.5', '2', '3.0'],
            answer: 1,
            explain: 'a 与 b 中有一个是 float，`a/b` 按浮点除法计算，结果为 2.5，按 `%.1f` 输出仍为 2.5。'
          },
          {
            id: 'wb-s3', type: 'single', marks: 2,
            stem: '有定义如下，则 `sizeof(s)` 与 `strlen(s)` 的值分别是：',
            code: String.raw`char s[] = "A\0B\0C";`,
            options: ['6 和 1', '6 和 2', '3 和 1', '5 和 1'],
            answer: 0,
            explain: '数组包含 A、\\0、B、\\0、C 与自动补齐的结尾 \\0，共 6 字节；strlen 遇到第一个 \\0 就停止，结果为 1。'
          },
          {
            id: 'wb-s4', type: 'single', marks: 2,
            stem: '执行下列代码后，输出结果是：',
            code: String.raw`char c = '5';
printf("%d", c - '0');`,
            options: ['5', '0', "'5'", '53'],
            answer: 0,
            explain: '字符常量是整数类型的值，`\'5\' - \'0\'` 等于 5；用 `%d` 输出整数 5。'
          },
          {
            id: 'wb-s5', type: 'single', marks: 2,
            stem: '执行下列代码后，输出结果是：',
            code: String.raw`int a[3] = {1, 2, 3}, *p = a;
printf("%d", *(p + 1) + p[2]);`,
            options: ['3', '4', '5', '6'],
            answer: 2,
            explain: '`*(p+1)` 是 a[1]，值为 2；`p[2]` 是 a[2]，值为 3；两者之和为 5。'
          },
          {
            id: 'wb-s6', type: 'single', marks: 2,
            stem: '`sizeof("Hello")` 的值是：',
            options: ['5', '6', '7', '4'],
            answer: 1,
            explain: '字符串字面量包含 5 个字符和结尾的 \\0，共 6 字节。'
          },
          {
            id: 'wb-s7', type: 'single', marks: 2,
            stem: '执行下列代码后，输出的结果是：',
            code: String.raw`int a = 0, b = 0;
if (a++ || b++);
printf("%d,%d", a, b);`,
            options: ['0,0', '1,0', '0,1', '1,1'],
            answer: 3,
            explain: '`a++` 取旧值 0 作为 `||` 的左操作数，a 自增为 1；左操作数为 0，`||` 仍需计算右操作数，b 自增为 1。结果为 1,1。'
          },
          {
            id: 'wb-s8', type: 'single', marks: 2,
            stem: '执行下列代码后，输出的结果是：',
            code: String.raw`char c = 'B';
switch (c) {
    case 'A': putchar('1');
    case 'B': putchar('2');
    case 'C': putchar('3'); break;
    default: putchar('4');
}`,
            options: ['2', '23', '3', '123'],
            answer: 1,
            explain: 'c 为 B，执行 case B 的 putchar(\'2\') 后没有 break，继续执行 case C 的 putchar(\'3\')，遇到 break 结束。输出 23。'
          },
          {
            id: 'wb-s9', type: 'single', marks: 2,
            stem: '执行下列代码后，输出结果是：',
            code: String.raw`int a[2][3] = {{1, 2, 3}, {4, 5, 6}};
int (*p)[3] = a;
printf("%d", *(*(p + 1) + 2));`,
            options: ['3', '4', '6', '5'],
            answer: 2,
            explain: 'p 指向含 3 个 int 的数组；`*(p+1)` 是第二行，再取第 3 个元素，得到 a[1][2] = 6。'
          },
          {
            id: 'wb-s10', type: 'single', marks: 2,
            stem: '执行下列代码后，输出结果是：',
            code: String.raw`char *p = "abcdef";
p += 2;
printf("%s", p);`,
            options: ['ab', 'cdef', 'bcde', 'def'],
            answer: 1,
            explain: 'p 原指向字符串首字符，加 2 后指向字符 \'c\'，从该位置输出字符串得到 cdef。'
          },
          {
            id: 'wb-s11', type: 'single', marks: 2,
            stem: '下列递归函数 `f(4)` 的返回值是：',
            code: String.raw`int f(int n) {
    if (n == 0) return 0;
    return n + f(n - 1);
}`,
            options: ['10', '24', '4', '9'],
            answer: 0,
            explain: 'f(4)=4+f(3)=4+3+f(2)=4+3+2+f(1)=4+3+2+1+f(0)=10。'
          },
          {
            id: 'wb-s12', type: 'single', marks: 2,
            stem: '执行下列语句后，输出结果是（方框表示空格）：',
            code: String.raw`printf("[%5.2f]", 3.14159);`,
            options: ['[3.14]', '[ 3.14]', '[  3.14]', '[3.14159]'],
            answer: 1,
            explain: '`%5.2f` 总宽度为 5，保留两位小数；3.14 占 4 个字符，前面补 1 个空格。'
          }
        ]
      },
      {
        id: 'wb2', title: '二、多项选择', marks: 6,
        desc: '共 3 题，每题 2 分。每题有一个或多个正确选项，全部选对得满分。',
        questions: [
          {
            id: 'wb-m1', type: 'multi', marks: 2,
            stem: '关于数组与指针，下列说法正确的有：',
            options: ['数组名在表达式中通常转换为指向首元素的指针', '`int a[3]; a++;` 是合法语句', '`int (*p)[3]` 可以接收 `int a[2][3]` 的地址', '`char s[] = "abc"; sizeof(s)` 的值为 4'],
            answer: [0, 2, 3],
            explain: '数组名通常转换为首元素地址，但本身不能自增；`int (*p)[3]` 指向含 3 个 int 的数组；`char s[]="abc"` 占据 4 字节（含结尾 \\0）。'
          },
          {
            id: 'wb-m2', type: 'multi', marks: 2,
            stem: '关于文件打开模式，下列说法正确的有：',
            options: ['`"r+"` 用于打开已有文件，并允许读写', '`"w"` 打开文件时，若文件已存在则清空其内容', '`"a"` 在文件不存在时会创建文件', '`"rb"` 以文本方式打开文件'],
            answer: [0, 1, 2],
            explain: '`r+` 要求文件已有并允许读写；`w` 截断文件；`a` 追加并可在不存在时创建；`rb` 中的 b 表示二进制模式。'
          },
          {
            id: 'wb-m3', type: 'multi', marks: 2,
            stem: '关于函数与作用域，下列说法正确的有：',
            options: ['函数定义不能嵌套在另一个函数定义内部', '数组作为形参时，函数内 `sizeof(形参)` 得到原数组的总字节数', '静态局部变量只初始化一次，函数多次调用之间保留其值', '函数可以返回指针类型的值'],
            answer: [0, 2, 3],
            explain: 'A、C、D 正确；B 错误：数组形参会退化为指针，函数内 `sizeof(形参)` 得到指针大小。'
          }
        ]
      },
      {
        id: 'wb3', title: '三、读程序写结果', marks: 8,
        desc: '共 2 题，每题 4 分。写出程序运行后屏幕上的输出。',
        questions: [
          {
            id: 'wb-r1', type: 'read', marks: 4,
            stem: '写出下列程序的运行结果。',
            code: String.raw`#include <stdio.h>
int main(void) {
    int a[] = {1, 3, 5, 7, 9};
    int *p = a + 1;
    int s = 0;
    for (; p < a + 4; p++) s += *p;
    printf("%d", s);
    return 0;
}`,
            answer: '15',
            accept: ['15'],
            explain: 'p 从 a[1] 开始，条件 p < a+4 使 p 依次指向 a[1]、a[2]、a[3]，对应值 3、5、7，累加得 15。'
          },
          {
            id: 'wb-r2', type: 'read', marks: 4,
            stem: '写出下列程序的运行结果。',
            code: String.raw`#include <stdio.h>
int f(int n) {
    if (n < 10) return n;
    return n % 10 + f(n / 10);
}
int main(void) {
    printf("%d", f(407));
    return 0;
}`,
            answer: '11',
            accept: ['11'],
            explain: 'f(407)=f(40)+7，f(40)=f(4)+0=4，因此 f(407)=4+0+7=11。'
          }
        ]
      },
      {
        id: 'wb4', title: '四、程序填空', marks: 12,
        desc: '共 2 题、6 空，每空 2 分。填写适当的表达式或语句，使程序实现指定功能。',
        questions: [
          {
            id: 'wb-f1', type: 'fill', marks: 6,
            stem: '下列函数用指针遍历数组，返回数组 a 中 n 个元素之和。填第 (1)–(3) 空；每空只写一条表达式或语句。',
            code: String.raw`int sum_array(int *a, int n) {
    int s = 0;
    (1) ;
    for (; p < a + n; p++)
        s += (2) ;
    return (3) ;
}`,
            blanks: [
              { id: 'wb-f1-1', label: '(1)', answer: 'int *p = a', accept: ['int*p=a'] },
              { id: 'wb-f1-2', label: '(2)', answer: '*p', accept: ['*(p)', 'p[0]'] },
              { id: 'wb-f1-3', label: '(3)', answer: 's', accept: [] }
            ],
            explain: '定义指针 p 指向数组首元素；循环中通过 *p 取当前元素；最后返回累加和 s。'
          },
          {
            id: 'wb-f2', type: 'fill', marks: 6,
            stem: '下列函数删除单链表中第一次出现的值为 x 的结点，并返回头指针；若不存在则原样返回。填第 (4)–(6) 空。',
            code: String.raw`Node *delete_first(Node *head, int x) {
    Node *p = head, *pre = NULL;
    while (p != NULL && p->data != x) {
        pre = p;
        p = p->next;
    }
    if (p == NULL) return head;
    if (pre == NULL) head = (4) ;
    else pre->next = (5) ;
    free(p);
    return (6) ;
}`,
            blanks: [
              { id: 'wb-f2-1', label: '(4)', answer: 'p->next', accept: ['(*p).next'] },
              { id: 'wb-f2-2', label: '(5)', answer: 'p->next', accept: ['(*p).next'] },
              { id: 'wb-f2-3', label: '(6)', answer: 'head', accept: [] }
            ],
            explain: 'p 指向待删除结点时，若 pre 为空则待删除结点为表头，应让 head 指向其后继；否则让前驱的 next 指向其后继。最后返回 head。'
          }
        ]
      },
      {
        id: 'wb5', title: '五、程序改错', marks: 8,
        desc: '指出错误所在行并改正；本题共有三处错误。',
        questions: [
          {
            id: 'wb-c1', type: 'correct', marks: 8,
            stem: '下面的函数旨在返回数组 a 中偶数的个数。程序中有三处错误，请写出错误行号并改正。',
            code: String.raw`int count_even(int a[], int n) {   /* 第 1 行 */
    int i, cnt;                       /* 第 2 行 */
    for (i = 0; i <= n; i++)          /* 第 3 行 */
        if (a[i] % 2 = 0)             /* 第 4 行 */
            cnt++;                    /* 第 5 行 */
    return cnt;                       /* 第 6 行 */
}                                     /* 第 7 行 */`,
            reference: '错误 1（第 2 行）：cnt 未初始化，应改为 `int i, cnt = 0;`。\n错误 2（第 3 行）：循环多执行一次并访问越界，应改为 `for (i = 0; i < n; i++)`。\n错误 3（第 4 行）：条件判断应使用 `==`，应改为 `if (a[i] % 2 == 0)`。',
            rubric: ['指出 cnt 未初始化并改为 `cnt = 0`', '循环条件应为 `i < n`', '条件判断应为 `a[i] % 2 == 0`']
          }
        ]
      },
      {
        id: 'wb6', title: '六、算法设计', marks: 10,
        desc: '写出算法思想，并用 C 语言实现；最后说明时间与额外空间复杂度。',
        questions: [
          {
            id: 'wb-d1', type: 'design', marks: 10,
            stem: '给定按非降序排列的整型数组 a（长度 n）和目标值 key。设计算法返回第一个大于或等于 key 的元素下标；若所有元素都小于 key，返回 n。\n要求：（1）说明算法思想（3 分）；（2）实现 `int lower_bound(int a[], int n, int key)`（4 分）；（3）分析时间复杂度与额外空间复杂度（3 分）。',
            reference: '算法思想：把搜索范围设为 [low, high)，初始 low=0、high=n。每轮取 mid=(low+high)/2；若 a[mid] < key，说明答案在 mid 右侧，令 low=mid+1；否则答案在 mid 或其左侧，令 high=mid。循环结束时 low 即为第一个大于或等于 key 的位置。',
            referenceCode: String.raw`int lower_bound(int a[], int n, int key) {
    int low = 0, high = n;
    while (low < high) {
        int mid = low + (high - low) / 2;
        if (a[mid] < key) low = mid + 1;
        else high = mid;
    }
    return low;
}`,
            sampleLabels: { input: '调用', output: '返回' },
            samples: [
              { note: '等于 key 时返回第一个位置', input: 'a = [1, 3, 5, 7], n = 4, key = 5', output: '2' },
              { note: '所有元素都小于 key', input: 'a = [1, 3, 5, 7], n = 4, key = 8', output: '4' }
            ],
            rubric: ['写出折半缩小的区间与终止条件（3 分）', '函数实现正确（4 分）', '时间复杂度 O(log n)、额外空间 O(1)（3 分）']
          }
        ]
      },
      {
        id: 'wb7', title: '七、编程', marks: 32,
        desc: '按给定的函数原型完成程序；注意函数边界、文件操作与字符串指针。',
        questions: [
          {
            id: 'wb-p1', type: 'program', marks: 16,
            stem: '学生记录定义为 `struct Student { int id; char name[20]; float score; };`。程序从键盘读入 N 及 N 条记录，按成绩降序排序；成绩相同时按学号升序。请完成以下三个函数。\n（1）`sort_students`：对结构体数组排序（6 分）。\n（2）`average`：返回所有学生的平均成绩（4 分）。\n（3）`save_students`：把排序后的记录写入文本文件 filename，格式为 `学号 姓名 成绩`（成绩保留 1 位小数），返回写入条数（6 分）。',
            code: String.raw`#include <stdio.h>

struct Student { int id; char name[20]; float score; };

void sort_students(struct Student a[], int n);
double average(struct Student a[], int n);
int save_students(struct Student a[], int n, char *filename);

int main(void) {
    struct Student a[100];
    int n, i;
    if (scanf("%d", &n) != 1) return 0;
    for (i = 0; i < n; i++)
        scanf("%d%19s%f", &a[i].id, a[i].name, &a[i].score);
    sort_students(a, n);
    for (i = 0; i < n; i++)
        printf("%d %s %.1f\n", a[i].id, a[i].name, a[i].score);
    printf("average=%.2f\n", average(a, n));
    printf("saved=%d\n", save_students(a, n, "b_result.txt"));
    return 0;
}`,
            reference: '排序使用冒泡或选择排序，比较“成绩降序，成绩相同按学号升序”；平均分用 double 累加后除以 n；保存时以写模式打开文件，逐条 fprintf，最后 fclose 并返回条数。',
            referenceCode: String.raw`void sort_students(struct Student a[], int n) {
    int i, j;
    struct Student t;
    for (i = 0; i < n - 1; i++)
        for (j = i + 1; j < n; j++)
            if (a[i].score < a[j].score ||
                (a[i].score == a[j].score && a[i].id > a[j].id)) {
                t = a[i]; a[i] = a[j]; a[j] = t;
            }
}

double average(struct Student a[], int n) {
    int i;
    double sum = 0;
    if (n <= 0) return 0;
    for (i = 0; i < n; i++) sum += a[i].score;
    return sum / n;
}

int save_students(struct Student a[], int n, char *filename) {
    FILE *fp = fopen(filename, "w");
    int i;
    if (fp == NULL) return 0;
    for (i = 0; i < n; i++)
        fprintf(fp, "%d %s %.1f\n", a[i].id, a[i].name, a[i].score);
    fclose(fp);
    return n;
}`,
            sampleLabels: { output: '屏幕输出' },
            samples: [
              {
                note: '成绩降序，同分按学号升序',
                input: `4
3 Wang 80
1 Li 90
2 Zhang 90
4 Zhao 70`,
                output: `1 Li 90.0
2 Zhang 90.0
3 Wang 80.0
4 Zhao 70.0
average=82.50
saved=4`,
                file: 'b_result.txt',
                fileOutput: `1 Li 90.0
2 Zhang 90.0
3 Wang 80.0
4 Zhao 70.0`
              },
              {
                note: '单条记录',
                input: `1
7 Chen 88.5`,
                output: `7 Chen 88.5
average=88.50
saved=1`,
                file: 'b_result.txt',
                fileOutput: '7 Chen 88.5'
              }
            ],
            rubric: ['sort_students：排序规则与交换逻辑正确（6 分）', 'average：double 累加并处理 n=0（4 分）', 'save_students：文件模式、格式、计数与 fclose（6 分）']
          },
          {
            id: 'wb-p2', type: 'program', marks: 16,
            stem: '输入一行文本（长度不超过 200，可含空格）。程序先删除其中所有非字母字符，再将剩余字符串原地逆序，最后输出处理后的字符串和长度。请完成 `filter_alpha` 与 `reverse_string` 两个函数。',
            code: String.raw`#include <stdio.h>
#include <string.h>

void filter_alpha(char *s);
void reverse_string(char *s);

int main(void) {
    char s[205];
    if (fgets(s, sizeof(s), stdin) == NULL) return 0;
    s[strcspn(s, "\n")] = '\0';
    filter_alpha(s);
    reverse_string(s);
    printf("%s\n", s);
    printf("length=%zu\n", strlen(s));
    return 0;
}`,
            reference: 'filter_alpha 用读、写两个指针扫描原串，只把字母复制到写指针位置，最后补 \\0；reverse_string 用左右指针向中间交换字符，遇到空串时直接返回。',
            referenceCode: String.raw`void filter_alpha(char *s) {
    char *p = s, *q = s;
    while (*p) {
        if ((*p >= 'A' && *p <= 'Z') || (*p >= 'a' && *p <= 'z')) *q++ = *p;
        p++;
    }
    *q = '\0';
}

void reverse_string(char *s) {
    char *l = s, *r = s, t;
    if (*s == '\0') return;
    while (*r) r++;
    r--;
    while (l < r) {
        t = *l;
        *l = *r;
        *r = t;
        l++;
        r--;
    }
}`,
            sampleLabels: { output: '屏幕输出' },
            samples: [
              { note: '去除非字母后逆序', input: 'a1b2c3', output: `cba
length=3` },
              { note: '含空格、标点与大写字母', input: 'Hello, World!', output: `dlroWolleH
length=10` }
            ],
            rubric: ['filter_alpha：正确保留字母并补结束符（8 分）', 'reverse_string：原地逆置、正确处理空串与边界（8 分）']
          }
        ]
      }
    ]
  });
})();
