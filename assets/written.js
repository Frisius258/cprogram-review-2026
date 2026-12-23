/* 2026 Fall 期末笔试预测卷（学习用途）
   结构参考 2020 秋、2021 秋 A/B、2021 春补考与 2023 秋考试说明。 */
(() => {
  window.EXAMS = window.EXAMS || {};

  window.EXAMS.written = {
    id: 'written',
    label: 'A',
    title: '2026 Fall 期末笔试预测卷（A）',
    subtitle: '依据 2022 年后的考核目标编制：概念判断、程序阅读、改错、算法设计与编程',
    minutes: 120,
    total: 100,
    confidence: '依据公开试题风格编制，非官方命题',
    note: '本卷满分 100 分，建议限时 120 分钟。客观题、程序填空与读程序题可自动判分；程序改错、算法设计和编程题需对照参考答案自评。',
    rationale: [
      '题型参考：2021 秋 A/B 的单选题、多选题、程序填空与编程题；2020 秋的读程序题；2023 秋说明列出的改错、算法设计与编程。',
      '知识点分布：指针/数组/字符串约 30%，控制与表达式约 15%，函数/作用域/递归约 15%，结构体/链表/文件约 25%，算法与其他约 15%。',
      '编题原则：减少孤立语法，侧重对程序的理解、修改与编写能力；主观题按 2023 说明强调算法思想与逻辑正确性。'
    ],
    sections: [
      {
        id: 'w1', title: '一、单项选择', marks: 30,
        desc: '共 20 题，每题 1.5 分。每题只有一个正确选项。',
        questions: [
          {
            id: 'w-s1', type: 'single', marks: 1.5,
            stem: '下列用户标识符中，合法的是：',
            options: ['2_sum', 'int', '_sum26', 'a-b'],
            answer: 2,
            explain: '标识符只能由字母、数字、下划线组成，不能以数字开头，不能是关键字，也不能含减号。_sum26 合法；int 是关键字；2_sum 以数字开头；a-b 含减号。'
          },
          {
            id: 'w-s2', type: 'single', marks: 1.5,
            stem: '表达式 `5 / 2 + 5 / 2.0` 的值是：',
            options: ['4.0', '4.5', '5.0', '5.5'],
            answer: 1,
            explain: '5/2 是整数除法，结果为 2；5/2.0 中有一个操作数为 double，结果为 2.5；相加得 4.5。'
          },
          {
            id: 'w-s3', type: 'single', marks: 1.5,
            stem: '有定义 `char s[] = "USTC2026";`，则 `sizeof(s)` 与 `strlen(s)` 的值分别是：',
            options: ['8 和 8', '9 和 8', '9 和 9', '10 和 8'],
            answer: 1,
            explain: '"USTC2026" 有 8 个字符，数组会自动在末尾补 \\0，所以 sizeof(s)=9，strlen(s)=8。'
          },
          {
            id: 'w-s4', type: 'single', marks: 1.5,
            stem: '`char c = \'M\';`，要正确判断 c 是否为小写字母，应使用：',
            options: ["'a' <= c <= 'z'", "(c >= 'a') || (c <= 'z')", "(c >= 'a') && (c <= 'z')", "(c >= 'a') and (c <= 'z')"],
            answer: 2,
            explain: '范围判断必须用逻辑与连接两个关系表达式。C 不支持连续比较；|| 会使判断过宽；and 不是 C 运算符。'
          },
          {
            id: 'w-s5', type: 'single', marks: 1.5,
            stem: '执行下列代码后，`j` 的值是：',
            code: `int i = 0, j = 5;
if (i == 0 || ++j == 6) ;
printf("%d", j);`,
            options: ['5', '6', '0', '1'],
            answer: 0,
            explain: '`i == 0` 为真，`||` 的右操作数不再计算，因此 `++j` 不执行，j 仍为 5。'
          },
          {
            id: 'w-s6', type: 'single', marks: 1.5,
            stem: '对于代码 `if (a < b) if (a < c) printf("1"); else printf("2");`，下列说法正确的是：',
            options: ['else 与第一个 if 配对', 'else 与第二个 if 配对', '两个 if 都会执行 else 分支', '代码编译错误'],
            answer: 1,
            explain: 'else 总是与它前面最近的、尚未配对的 if 配对，因此与内层 `if (a < c)` 配对。'
          },
          {
            id: 'w-s7', type: 'single', marks: 1.5,
            stem: '执行下列代码后，输出的结果是：',
            code: `int i, s = 0;
for (i = 1; i <= 5; i++) {
    if (i % 2 == 0) continue;
    s += i;
}
printf("%d", s);`,
            options: ['15', '9', '6', '10'],
            answer: 1,
            explain: '偶数被 continue 跳过，累加的是 1、3、5，和为 9。'
          },
          {
            id: 'w-s8', type: 'single', marks: 1.5,
            stem: '执行下列代码后，`s` 的值是：',
            code: `int k = 2, s = 0;
switch (k) {
    case 1: s += 1;
    case 2: s += 2;
    case 3: s += 3; break;
    default: s += 10;
}
printf("%d", s);`,
            options: ['2', '3', '5', '9'],
            answer: 2,
            explain: 'k=2 命中 case 2，执行 s+=2；没有 break，继续执行 case 3 的 s+=3，然后 break，s=5。'
          },
          {
            id: 'w-s9', type: 'single', marks: 1.5,
            stem: '下列二维数组定义中，语法正确的是：',
            options: ['int a[2][] = {{1,2,3},{4,5,6}};', 'int a[][3] = {1,2,3,4,5,6};', 'int a[2][3] = {{1,2,3},{4,5,6},{7,8,9}};', 'int a[][] = {1,2,3};'],
            answer: 1,
            explain: '二维数组的第二维必须给出。A、D 缺第二维；C 初值个数超过 2×3 个元素；B 合法，行数由初值自动确定。'
          },
          {
            id: 'w-s10', type: 'single', marks: 1.5,
            stem: '有定义 `char s[] = "a\\0bc";`，则 `sizeof(s)` 与 `strlen(s)` 的值分别是：',
            options: ['4 和 4', '5 和 1', '5 和 5', '4 和 1'],
            answer: 1,
            explain: '数组包含 a、\\0、b、c 和自动补的结尾 \\0，共 5 字节；strlen 遇到第一个 \\0 就停止，因此为 1。'
          },
          {
            id: 'w-s11', type: 'single', marks: 1.5,
            stem: '有数组定义 `int a[2][3];`，下面哪种形参能接收实参 `a`？',
            options: ['int *p', 'int (*p)[3]', 'int *p[3]', 'int **p'],
            answer: 1,
            explain: '二维数组名 a 会退化为指向“含 3 个 int 的数组”的指针，类型为 `int (*)[3]`；形参可写 `int p[][3]` 或 `int (*p)[3]`。'
          },
          {
            id: 'w-s12', type: 'single', marks: 1.5,
            stem: '执行下列代码后，输出的结果是：',
            code: `int a[] = {1, 2, 3, 4, 5};
int *p = &a[1];
printf("%d", p[2]);`,
            options: ['3', '4', '5', '2'],
            answer: 1,
            explain: 'p 指向 a[1]；p[2] 等价于 *(p+2)，即 a[3]，值为 4。'
          },
          {
            id: 'w-s13', type: 'single', marks: 1.5,
            stem: '执行下列程序后，输出的结果是：',
            code: `#include <stdio.h>
void swap(int *x, int *y) {
    int *t;
    t = x; x = y; y = t;
}
int main(void) {
    int a = 3, b = 4;
    swap(&a, &b);
    printf("%d,%d", a, b);
    return 0;
}`,
            options: ['3,3', '3,4', '4,3', '4,4'],
            answer: 1,
            explain: '函数只交换了形参指针 x、y 的指向，没有修改它们所指变量 a、b 的内容；调用后 a、b 仍为 3、4。'
          },
          {
            id: 'w-s14', type: 'single', marks: 1.5,
            stem: '执行下列程序后，输出的结果是：',
            code: `#include <stdio.h>
int f(void) {
    static int s = 0;
    return ++s;
}
int main(void) {
    int i;
    for (i = 0; i < 3; i++) printf("%d", f());
    return 0;
}`,
            options: ['111', '123', '012', '321'],
            answer: 1,
            explain: '静态局部变量 s 只初始化一次，每次调用自增并返回；三次依次输出 1、2、3。'
          },
          {
            id: 'w-s15', type: 'single', marks: 1.5,
            stem: '执行下列代码后，输出结果是：',
            code: `struct P { int x, y; } p = {3, 4}, *q = &p;
printf("%d", q->x * (*q).y);`,
            options: ['7', '12', '34', '无法确定'],
            answer: 1,
            explain: 'q->x 为 3，(*q).y 为 4，乘积为 12；q->x 与 (*q).x 等价。'
          },
          {
            id: 'w-s16', type: 'single', marks: 1.5,
            stem: '执行下列代码后，输出结果是：',
            code: `struct S { int x; double y; };
struct S a[3];
struct S *p = a;
p++;
printf("%d", (int)(p - a));`,
            options: ['0', '1', 'sizeof(struct S)', '编译错误'],
            answer: 1,
            explain: 'p 从 a[0] 移到 a[1]；同类型指针相减得到相隔的元素个数，结果为 1。'
          },
          {
            id: 'w-s17', type: 'single', marks: 1.5,
            stem: '要把一个已存在的文本文件以“在末尾追加并可读”的方式打开，应使用的模式是：',
            options: ['"r"', '"w"', '"a+"', '"wb"'],
            answer: 2,
            explain: '"a+" 表示追加并允许读；文件不存在会创建。 "r" 只读；"w" 会清空文件；"wb" 是二进制只写。'
          },
          {
            id: 'w-s18', type: 'single', marks: 1.5,
            stem: '在单链表中，指针 p 指向某结点，要把新结点 s 插入到 p 之后，正确的语句组是：',
            options: ['s->next = p; p->next = s;', 's->next = p->next; p->next = s;', 'p->next = s; s->next = p->next;', 's = p->next; p->next = s;'],
            answer: 1,
            explain: '必须先把 s 的 next 指向 p 原来的后继，再让 p 的 next 指向 s；否则会丢失 p 后面的链表。'
          },
          {
            id: 'w-s19', type: 'single', marks: 1.5,
            stem: '要动态分配恰好能存放 5 个 int 元素的空间，下列写法正确的是：',
            options: ['int *p = (int *)malloc(5 * sizeof(int));', 'int *p = (int *)malloc(5);', 'int *p = (int *)malloc(5 * sizeof(int *));', 'int p = (int)malloc(5 * sizeof(int));'],
            answer: 0,
            explain: '每个 int 需要 sizeof(int) 字节，5 个元素需要 5*sizeof(int)；返回值转换为 int * 后赋给指针变量。'
          },
          {
            id: 'w-s20', type: 'single', marks: 1.5,
            stem: '下列递归函数的返回值是 `func(4)`，其值为：',
            code: `int func(int n) {
    if (n <= 1) return 1;
    return n * func(n - 1);
}`,
            options: ['24', '10', '120', '4'],
            answer: 0,
            explain: 'func(4)=4*func(3)=4*3*func(2)=4*3*2*func(1)=24。'
          }
        ]
      },
      {
        id: 'w2', title: '二、多项选择（不定项）', marks: 10,
        desc: '共 5 题，每题 2 分。每题有一个或多个正确选项，全对得满分。',
        questions: [
          {
            id: 'w-m1', type: 'multi', marks: 2,
            stem: '关于字符数组与字符指针，下列说法正确的有：',
            options: ['`char s[] = "hello";` 中的 s 可以被修改', '`char *p = "hello";` 中的 p 可以重新指向其他字符串', '`char *p = "hello";` 可以通过 p[0] = \'H\' 修改字符串常量的内容', '`char s[] = "hello";` 中 sizeof(s) 为 6'],
            answer: [0, 1, 3],
            explain: 'A 正确，字符数组的内容可改；B 正确，指针变量可改指向；C 错误，字符串常量通常位于只读区，修改是未定义行为；D 正确，6 个字节含结尾 \\0。'
          },
          {
            id: 'w-m2', type: 'multi', marks: 2,
            stem: '关于变量的生存期与作用域，下列说法正确的有：',
            options: ['全局变量具有静态存储期', '静态局部变量在函数多次调用之间保留其值', '自动局部变量在离开其所在块时释放', '不同函数中同名的局部变量会互相覆盖'],
            answer: [0, 1, 2],
            explain: 'A、B、C 正确；D 错误，不同函数中的同名局部变量是彼此独立的对象，只是名字相同。'
          },
          {
            id: 'w-m3', type: 'multi', marks: 2,
            stem: '以 `"wb+"` 模式打开文件，下列说法正确的有：',
            options: ['打开的是二进制文件', '打开后可以读取数据', '被打开的文件必须已经存在', '若文件已存在，其内容会被清空'],
            answer: [0, 1, 3],
            explain: '"wb+" 是二进制读写模式；文件不存在时会创建，存在则清空。因此 C 错误。'
          },
          {
            id: 'w-m4', type: 'multi', marks: 2,
            stem: '关于 switch 语句，下列说法正确的有：',
            options: ['switch 后的表达式可以是整型或字符型', 'case 后面必须是整型或字符型常量表达式', '每个 case 都必须有 break 语句', 'default 分支可以省略'],
            answer: [0, 1, 3],
            explain: 'switch 要求整型/字符型表达式，case 要求常量；break 不是必须的（但通常需要）；default 可省略。'
          },
          {
            id: 'w-m5', type: 'multi', marks: 2,
            stem: '关于结构体与链表，下列说法正确的有：',
            options: ['相同类型的结构体变量之间可以整体赋值', '结构体中可以包含指向自身类型的指针', '`p->next` 与 `(*p).next` 等价', '两个结构体变量可以直接用 == 比较是否相等'],
            answer: [0, 1, 2],
            explain: '结构体可以整体赋值，也可以自引用（链表结点）；p->next 等价于 (*p).next；但结构体不能用 == 直接比较。'
          }
        ]
      },
      {
        id: 'w3', title: '三、读程序写结果', marks: 16,
        desc: '共 4 题，每题 4 分。写出程序运行后屏幕上的输出，注意空格、换行和符号。',
        questions: [
          {
            id: 'w-r1', type: 'read', marks: 4,
            stem: '写出下列程序的运行结果。',
            code: `#include <stdio.h>
int main(void) {
    int i, s = 0;
    for (i = 1; i <= 6; i++) {
        switch (i % 3) {
            case 0: s += i; break;
            case 1: s += 1;
            case 2: s += 2; break;
        }
    }
    printf("%d", s);
    return 0;
}`,
            answer: '19',
            accept: ['19'],
            explain: 'i=1：case1 加1后贯穿到 case2 再加2（s=3）；i=2 加2（5）；i=3 加3（8）；i=4 加1再贯穿加2（11）；i=5 加2（13）；i=6 加6（19）。'
          },
          {
            id: 'w-r2', type: 'read', marks: 4,
            stem: '写出下列程序的运行结果。',
            code: `#include <stdio.h>
int main(void) {
    char s[] = "abcdef";
    char *p = s + 2;
    printf("%s,%c", p, *(p - 1));
    return 0;
}`,
            answer: 'cdef,b',
            accept: ['cdef,b'],
            explain: 'p 指向第 3 个字符 \'c\'；%s 从 p 输出到结尾得到 cdef；*(p-1) 是前一个字符 \'b\'。'
          },
          {
            id: 'w-r3', type: 'read', marks: 4,
            stem: '写出下列程序的运行结果。',
            code: `#include <stdio.h>
int f(int n) {
    if (n < 10) return n;
    return f(n / 10) + n % 10;
}
int main(void) {
    printf("%d", f(2026));
    return 0;
}`,
            answer: '10',
            accept: ['10'],
            explain: 'f(2026)=f(202)+6，f(202)=f(20)+2，f(20)=f(2)+0=2；所以 f(202)=4，f(2026)=10。'
          },
          {
            id: 'w-r4', type: 'read', marks: 4,
            stem: '写出下列程序的运行结果。',
            code: `#include <stdio.h>
int a = 1;
int f(int x) {
    static int a = 2;
    a += x;
    return a;
}
int main(void) {
    int b = 5, i;
    for (i = 0; i < 2; i++) b = f(i);
    printf("%d,%d", a, b);
    return 0;
}`,
            answer: '1,3',
            accept: ['1,3'],
            explain: '函数 f 内的静态局部变量 a 遮蔽了全局变量 a：f(0) 后内部 a=2，f(1) 后内部 a=3；全局 a 始终为 1，b 最终为 3。'
          }
        ]
      },
      {
        id: 'w4', title: '四、程序填空', marks: 15,
        desc: '共 3 题、10 空，每空 1.5 分。填写适当的表达式或语句，使程序实现指定功能。',
        questions: [
          {
            id: 'w-f1', type: 'fill', marks: 4.5,
            stem: '在升序数组 a（长度 n）中进行折半查找。若找到返回该元素下标，否则返回 -1。填第 (1)–(3) 空。',
            code: `int binary_search(int a[], int n, int key) {
    int low = 0, high = n - 1, mid;
    while ( (1) ) {
        mid = (low + high) / 2;
        if (a[mid] == key) return mid;
        if (a[mid] < key) (2) ;
        else (3) ;
    }
    return -1;
}`,
            blanks: [
              { id: 'w-f1-1', label: '(1)', answer: 'low <= high', accept: ['low<=high', 'low<=high'] },
              { id: 'w-f1-2', label: '(2)', answer: 'low = mid + 1', accept: ['low=mid+1'] },
              { id: 'w-f1-3', label: '(3)', answer: 'high = mid - 1', accept: ['high=mid-1'] }
            ],
            explain: '折半查找的循环条件是 low <= high；目标比中间元素大时更新 low，否则更新 high。'
          },
          {
            id: 'w-f2', type: 'fill', marks: 4.5,
            stem: '下列函数删除字符串 s 中的所有数字字符，其余字符保持原顺序，并在末尾补字符串结束符。填第 (4)–(6) 空。',
            code: `void del_digits(char *s) {
    char *p = s, *q = s;
    while (*p) {
        if (*p < '0' || *p > '9') {
            *q = *p;
            (4) ;
        }
        (5) ;
    }
    (6) = '\\0';
}`,
            blanks: [
              { id: 'w-f2-1', label: '(4)', answer: 'q++', accept: ['++q', 'q=q+1', 'q+=1'] },
              { id: 'w-f2-2', label: '(5)', answer: 'p++', accept: ['++p', 'p=p+1', 'p+=1'] },
              { id: 'w-f2-3', label: '(6)', answer: '*q', accept: ['*(q)', 'q[0]'] }
            ],
            explain: 'p 负责扫描原字符串，q 负责写回保留的字符；每保留一个字符 q 前移；最后在 q 处补结束符。'
          },
          {
            id: 'w-f3', type: 'fill', marks: 6,
            stem: 'head 指向按 data 升序排列的单链表。函数把新值 x 插入到第一个大于 x 的结点之前；若不存在这样的结点，则插到表尾（相同元素保持原有相对顺序）。填第 (7)–(10) 空。',
            code: `typedef struct Node {
    int data;
    struct Node *next;
} Node;

Node *insert(Node *head, int x) {
    Node *p = head, *pre = NULL, *newp;
    newp = (Node *)malloc(sizeof(Node));
    newp->data = x;
    newp->next = NULL;
    while (p != NULL && (7) ) {
        pre = p;
        p = p->next;
    }
    if (pre == NULL) {
        newp->next = head;
        (8) ;
    } else {
        (9) ;
        pre->next = newp;
    }
    (10) ;
}`,
            blanks: [
              { id: 'w-f3-1', label: '(7)', answer: 'p->data <= x', accept: ['p->data<=x', 'x>=p->data', '(*p).data<=x'] },
              { id: 'w-f3-2', label: '(8)', answer: 'head = newp', accept: ['head=newp'] },
              { id: 'w-f3-3', label: '(9)', answer: 'newp->next = p', accept: ['newp->next=p'] },
              { id: 'w-f3-4', label: '(10)', answer: 'return head', accept: ['return(head)', 'return head'] }
            ],
            explain: '为了插入到第一个大于 x 的结点之前，循环应越过所有 <= x 的结点；新结点为表头时更新 head；否则接在 pre 之后、p 之前；最后返回 head。'
          }
        ]
      },
      {
        id: 'w5', title: '五、程序改错', marks: 9,
        desc: '共 2 题，每题 4.5 分。指出错误所在行并改正；若一题有多处错误，应全部指出。',
        questions: [
          {
            id: 'w-c1', type: 'correct', marks: 4.5,
            stem: '下面的函数旨在返回数组 a 中 n 个元素的平均值。程序中有三处错误，请写出错误行号并改正。',
            code: `float average(int a[], int n) {      /* 第 1 行 */
    int i, sum;                      /* 第 2 行 */
    for (i = 0; i <= n; i++)         /* 第 3 行 */
        sum += a[i];                 /* 第 4 行 */
    return sum / n;                  /* 第 5 行 */
}                                    /* 第 6 行 */`,
            reference: '错误 1（第 2 行）：sum 未初始化，应改为 `int i, sum = 0;`。\n错误 2（第 3 行）：循环多执行一次且越界，应改为 `for (i = 0; i < n; i++)`。\n错误 3（第 5 行）：sum 和 n 都是 int，除法会截断；应改为 `return (float)sum / n;`（或先强制转换）。',
            rubric: ['指出 sum 未初始化并给出 `sum = 0`', '指出循环边界应为 `i < n`', '指出整数除法问题并改为 `(float)sum / n` 或等价写法']
          },
          {
            id: 'w-c2', type: 'correct', marks: 4.5,
            stem: '下面程序要把 in.txt 的内容复制到 out.txt。共有三处错误，请指出并改正。',
            code: `#include <stdio.h>                /* 第 1 行 */
int main(void) {                  /* 第 2 行 */
    FILE *in, *out;               /* 第 3 行 */
    int ch;                       /* 第 4 行 */
    in = fopen("in.txt", "r");    /* 第 5 行 */
    out = fopen("out.txt", "r");  /* 第 6 行 */
    while ((ch = fgetc(in)) == EOF) /* 第 7 行 */
        fputc(ch, out);           /* 第 8 行 */
    fclose(in); fclose(in);       /* 第 9 行 */
    return 0;                     /* 第 10 行 */
}                                 /* 第 11 行 */`,
            reference: '错误 1（第 6 行）：out.txt 应以写模式打开，应改为 `out = fopen("out.txt", "w");`。\n错误 2（第 7 行）：读到 EOF 时应结束循环，应改为 `while ((ch = fgetc(in)) != EOF)`。\n错误 3（第 9 行）：只关闭了 in，应改为 `fclose(in); fclose(out);`。',
            rubric: ['把 out.txt 的打开模式改为 "w"', '把循环条件改为 `!= EOF`', '把第二个 fclose 的参数改为 out']
          }
        ]
      },
      {
        id: 'w6', title: '六、算法设计', marks: 8,
        desc: '写出算法思想，并用 C 语言函数实现；最后说明时间复杂度和额外空间复杂度。',
        questions: [
          {
            id: 'w-d1', type: 'design', marks: 8,
            stem: '输入一个不含空格的字符串 s（长度不超过 1000），判断它是否为回文串。\n要求：（1）写出算法思想（3 分）；（2）用指针实现 `int is_palindrome(char *s)`（3 分）；（3）分析时间复杂度与额外空间复杂度（2 分）。',
            reference: '算法思想：设置左右两个指针，分别指向字符串首字符和最后一个字符；向中间移动并逐对比较。若发现不相等的字符立即返回 0；全部比较完返回 1。空串或单字符视为回文。',
            referenceCode: `int is_palindrome(char *s) {
    char *left = s, *right = s;
    if (*s == '\\0') return 1;
    while (*right) right++;
    right--;
    while (left < right) {
        if (*left != *right) return 0;
        left++;
        right--;
    }
    return 1;
}`,
            sampleLabels: { input: '调用', output: '返回' },
            samples: [
              { note: '奇数长度回文', input: 's = "aba"', output: '1' },
              { note: '首尾相同但中间不同', input: 's = "abca"', output: '0' }
            ],
            rubric: ['写出双指针/首尾比较的算法思想（3 分）', '函数实现正确（3 分）', '时间复杂度 O(n)、额外空间 O(1)（2 分）']
          }
        ]
      },
      {
        id: 'w7', title: '七、编程', marks: 12,
        desc: '按给定的函数原型完成程序；注意边界情况、头指针的更新和文件操作。',
        questions: [
          {
            id: 'w-p1', type: 'program', marks: 12,
            stem: '学生记录定义为 `struct Student { int id; char name[20]; float score; struct Student *next; };`。请完成以下三个函数：\n（1）`create`：从键盘读入学生记录，直到学号为 -1 结束；每条记录格式为“学号 姓名 成绩”，用尾插法建立链表并返回头指针。（4 分）\n（2）`filter`：删除链表中成绩低于 pass 的结点（释放其内存），返回新的头指针。（5 分）\n（3）`save`：把链表中剩余记录按 `学号 姓名 成绩` 的格式（成绩保留 1 位小数）逐行写入文本文件 filename，返回写入的记录数。（3 分）\n注意：main 函数已给出，不得修改。',
            code: `#include <stdio.h>
#include <stdlib.h>
#include <string.h>

struct Student {
    int id;
    char name[20];
    float score;
    struct Student *next;
};

struct Student *create(void);
struct Student *filter(struct Student *head, float pass);
int save(struct Student *head, char *filename);

int main(void) {
    struct Student *head = create();
    head = filter(head, 60.0f);
    printf("%d\\n", save(head, "pass.txt"));
    return 0;
}`,
            reference: 'create 用尾插法维护 head/tail；filter 用前驱指针删除结点，删除头结点时更新 head，并返回新 head；save 以写模式打开文件，遍历链表用 fprintf 写入，最后 fclose 并返回计数。',
            referenceCode: `struct Student *create(void) {
    struct Student *head = NULL, *tail = NULL, *p;
    int id; char name[20]; float score;
    while (scanf("%d", &id) == 1 && id != -1) {
        if (scanf("%19s %f", name, &score) != 2) break;
        p = (struct Student *)malloc(sizeof(struct Student));
        if (p == NULL) break;
        p->id = id;
        strcpy(p->name, name);
        p->score = score;
        p->next = NULL;
        if (head == NULL) head = tail = p;
        else { tail->next = p; tail = p; }
    }
    return head;
}

struct Student *filter(struct Student *head, float pass) {
    struct Student *p = head, *pre = NULL, *t;
    while (p != NULL) {
        if (p->score < pass) {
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

int save(struct Student *head, char *filename) {
    FILE *fp = fopen(filename, "w");
    struct Student *p;
    int n = 0;
    if (fp == NULL) return 0;
    for (p = head; p != NULL; p = p->next) {
        fprintf(fp, "%d %s %.1f\\n", p->id, p->name, p->score);
        n++;
    }
    fclose(fp);
    return n;
}`,
            sampleLabels: { output: '屏幕输出' },
            samples: [
              {
                note: '删除不及格记录，60 分保留',
                input: `1 Zhang 85
2 Li 45
3 Wang 60
-1`,
                output: '2',
                file: 'pass.txt',
                fileOutput: `1 Zhang 85.0
3 Wang 60.0`
              },
              {
                note: '59.9 被删除，60.0 保留',
                input: `4 Zhao 59.9
5 Qian 60.0
-1`,
                output: '1',
                file: 'pass.txt',
                fileOutput: '5 Qian 60.0'
              }
            ],
            rubric: ['create：尾插、正确读取到 -1、返回 head（4 分）', 'filter：正确处理头结点/中间结点/不存在，释放内存，返回新 head（5 分）', 'save：正确文件模式、格式与计数，fclose（3 分）']
          }
        ]
      }
    ]
  };
  window.EXAMS.writtenSets = window.EXAMS.writtenSets || [];
  if (!window.EXAMS.writtenSets.includes(window.EXAMS.written)) {
    window.EXAMS.writtenSets.unshift(window.EXAMS.written);
  }
})();
