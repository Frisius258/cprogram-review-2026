/* 2026 Fall 笔试预测卷（A）：按 2026 Fall 笔试题型重排（单选 16 + 多选 7 + 单项填空 10 + 程序填空 5 题 15 空 + 流程图 2）。
   本文件由 tools/build-written-abc.cjs 生成，修改数据后重新运行脚本。 */
(() => {
  window.EXAMS = window.EXAMS || {};
  window.EXAMS.written = {
  "id": "written",
  "label": "A",
  "title": "2026 Fall 期末笔试预测卷（A）",
  "subtitle": "2026 Fall 笔试题型：16 单选 + 7 多选 + 10 单项填空 + 5 题 15 空程序填空 + 2 流程图",
  "minutes": 120,
  "total": 100,
  "confidence": "依据 2026 Fall 考试说明与公开题型编制，非官方命题",
  "note": "本卷按 2026 Fall 考试说明重排：满分 100 分，建议限时 120 分钟。考试范围第 2–5 章，不涉及结构体、文件、链表、指向函数的指针和命令行参数；不考手写完整程序。",
  "rationale": [
    "题型与分值：单选 16×1 + 多选 7×2 + 单项填空 10×2 + 程序填空 5 题 15 空×2 + 画流程图 2×10 = 100 分。",
    "知识范围：数据类型与表达式、控制结构、数组与字符串、函数与递归、指针与动态内存；按第 2–5 章训练，不涉及结构体、文件、链表、指向函数的指针和命令行参数。",
    "训练目标：基本概念理解、程序阅读、模块设计与程序填空、流程图表达；按 2026 说明不考手写完整程序。"
  ],
  "sections": [
    {
      "id": "w1",
      "title": "一、单选题",
      "marks": 16,
      "desc": "共 16 题，每题 1 分。每题只有一个正确选项。",
      "questions": [
        {
          "id": "w-s1",
          "type": "single",
          "marks": 1,
          "stem": "下列用户标识符中，合法的是：",
          "options": [
            "`2_sum`",
            "`int`",
            "`_sum26`",
            "`a-b`"
          ],
          "answer": 2,
          "explain": "标识符只能由字母、数字、下划线组成，不能以数字开头，不能是关键字，也不能含减号。_sum26 合法；int 是关键字；2_sum 以数字开头；a-b 含减号。"
        },
        {
          "id": "w-s2",
          "type": "single",
          "marks": 1,
          "stem": "表达式 `5 / 2 + 5 / 2.0` 的值是：",
          "options": [
            "4.0",
            "4.5",
            "5.0",
            "5.5"
          ],
          "answer": 1,
          "explain": "5/2 是整数除法，结果为 2；5/2.0 中有一个操作数为 double，结果为 2.5；相加得 4.5。"
        },
        {
          "id": "w-s3",
          "type": "single",
          "marks": 1,
          "stem": "有定义 `char s[] = \"USTC2026\";`，则 `sizeof(s)` 与 `strlen(s)` 的值分别是：",
          "options": [
            "8 和 8",
            "9 和 8",
            "9 和 9",
            "10 和 8"
          ],
          "answer": 1,
          "explain": "\"USTC2026\" 有 8 个字符，数组会自动在末尾补 \\0，所以 sizeof(s)=9，strlen(s)=8。"
        },
        {
          "id": "w-s4",
          "type": "single",
          "marks": 1,
          "stem": "`char c = 'M';`，要正确判断 c 是否为小写字母，应使用：",
          "options": [
            "`'a' <= c <= 'z'`",
            "`(c >= 'a') || (c <= 'z')`",
            "`(c >= 'a') && (c <= 'z')`",
            "`(c >= 'a') and (c <= 'z')`"
          ],
          "answer": 2,
          "explain": "范围判断必须用逻辑与连接两个关系表达式。C 不支持连续比较；|| 会使判断过宽；and 不是 C 运算符。"
        },
        {
          "id": "w-s5",
          "type": "single",
          "marks": 1,
          "stem": "执行下列代码后，`j` 的值是：",
          "code": "int i = 0, j = 5;\nif (i == 0 || ++j == 6) ;\nprintf(\"%d\", j);",
          "options": [
            "5",
            "6",
            "0",
            "1"
          ],
          "answer": 0,
          "explain": "`i == 0` 为真，`||` 的右操作数不再计算，因此 `++j` 不执行，j 仍为 5。"
        },
        {
          "id": "w-s6",
          "type": "single",
          "marks": 1,
          "stem": "对于代码 `if (a < b) if (a < c) printf(\"1\"); else printf(\"2\");`，下列说法正确的是：",
          "options": [
            "else 与第一个 if 配对",
            "else 与第二个 if 配对",
            "两个 if 都会执行 else 分支",
            "代码编译错误"
          ],
          "answer": 1,
          "explain": "else 总是与它前面最近的、尚未配对的 if 配对，因此与内层 `if (a < c)` 配对。"
        },
        {
          "id": "w-s7",
          "type": "single",
          "marks": 1,
          "stem": "执行下列代码后，输出的结果是：",
          "code": "int i, s = 0;\nfor (i = 1; i <= 5; i++) {\n    if (i % 2 == 0) continue;\n    s += i;\n}\nprintf(\"%d\", s);",
          "options": [
            "15",
            "9",
            "6",
            "10"
          ],
          "answer": 1,
          "explain": "偶数被 continue 跳过，累加的是 1、3、5，和为 9。"
        },
        {
          "id": "w-s8",
          "type": "single",
          "marks": 1,
          "stem": "执行下列代码后，`s` 的值是：",
          "code": "int k = 2, s = 0;\nswitch (k) {\n    case 1: s += 1;\n    case 2: s += 2;\n    case 3: s += 3; break;\n    default: s += 10;\n}\nprintf(\"%d\", s);",
          "options": [
            "2",
            "3",
            "5",
            "9"
          ],
          "answer": 2,
          "explain": "k=2 命中 case 2，执行 s+=2；没有 break，继续执行 case 3 的 s+=3，然后 break，s=5。"
        },
        {
          "id": "w-s9",
          "type": "single",
          "marks": 1,
          "stem": "下列二维数组定义中，语法正确的是：",
          "options": [
            "`int a[2][] = {{1,2,3},{4,5,6}};`",
            "`int a[][3] = {1,2,3,4,5,6};`",
            "`int a[2][3] = {{1,2,3},{4,5,6},{7,8,9}};`",
            "`int a[][] = {1,2,3};`"
          ],
          "answer": 1,
          "explain": "二维数组的第二维必须给出。A、D 缺第二维；C 初值个数超过 2×3 个元素；B 合法，行数由初值自动确定。"
        },
        {
          "id": "w-s10",
          "type": "single",
          "marks": 1,
          "stem": "有定义 `char s[] = \"a\\0bc\";`，则 `sizeof(s)` 与 `strlen(s)` 的值分别是：",
          "options": [
            "4 和 4",
            "5 和 1",
            "5 和 5",
            "4 和 1"
          ],
          "answer": 1,
          "explain": "数组包含 a、\\0、b、c 和自动补的结尾 \\0，共 5 字节；strlen 遇到第一个 \\0 就停止，因此为 1。"
        },
        {
          "id": "w-s11",
          "type": "single",
          "marks": 1,
          "stem": "有数组定义 `int a[2][3];`，下面哪种形参能接收实参 `a`？",
          "options": [
            "`int *p`",
            "`int (*p)[3]`",
            "`int *p[3]`",
            "`int **p`"
          ],
          "answer": 1,
          "explain": "二维数组名 a 会退化为指向“含 3 个 int 的数组”的指针，类型为 `int (*)[3]`；形参可写 `int p[][3]` 或 `int (*p)[3]`。"
        },
        {
          "id": "w-s12",
          "type": "single",
          "marks": 1,
          "stem": "执行下列代码后，输出的结果是：",
          "code": "int a[] = {1, 2, 3, 4, 5};\nint *p = &a[1];\nprintf(\"%d\", p[2]);",
          "options": [
            "3",
            "4",
            "5",
            "2"
          ],
          "answer": 1,
          "explain": "p 指向 a[1]；p[2] 等价于 *(p+2)，即 a[3]，值为 4。"
        },
        {
          "id": "w-s13",
          "type": "single",
          "marks": 1,
          "stem": "执行下列程序后，输出的结果是：",
          "code": "#include <stdio.h>\nvoid swap(int *x, int *y) {\n    int *t;\n    t = x; x = y; y = t;\n}\nint main(void) {\n    int a = 3, b = 4;\n    swap(&a, &b);\n    printf(\"%d,%d\", a, b);\n    return 0;\n}",
          "options": [
            "3,3",
            "3,4",
            "4,3",
            "4,4"
          ],
          "answer": 1,
          "explain": "函数只交换了形参指针 x、y 的指向，没有修改它们所指变量 a、b 的内容；调用后 a、b 仍为 3、4。"
        },
        {
          "id": "w-s14",
          "type": "single",
          "marks": 1,
          "stem": "执行下列程序后，输出的结果是：",
          "code": "#include <stdio.h>\nint f(void) {\n    static int s = 0;\n    return ++s;\n}\nint main(void) {\n    int i;\n    for (i = 0; i < 3; i++) printf(\"%d\", f());\n    return 0;\n}",
          "options": [
            "111",
            "123",
            "012",
            "321"
          ],
          "answer": 1,
          "explain": "静态局部变量 s 只初始化一次，每次调用自增并返回；三次依次输出 1、2、3。"
        },
        {
          "id": "w-s19",
          "type": "single",
          "marks": 1,
          "stem": "要动态分配恰好能存放 5 个 int 元素的空间，下列写法正确的是：",
          "options": [
            "`int *p = (int *)malloc(5 * sizeof(int));`",
            "`int *p = (int *)malloc(5);`",
            "`int *p = (int *)malloc(5 * sizeof(int *));`",
            "`int p = (int)malloc(5 * sizeof(int));`"
          ],
          "answer": 0,
          "explain": "每个 int 需要 sizeof(int) 字节，5 个元素需要 5*sizeof(int)；返回值转换为 int * 后赋给指针变量。"
        },
        {
          "id": "w-s20",
          "type": "single",
          "marks": 1,
          "stem": "下列递归函数的返回值是 `func(4)`，其值为：",
          "code": "int func(int n) {\n    if (n <= 1) return 1;\n    return n * func(n - 1);\n}",
          "options": [
            "24",
            "10",
            "120",
            "4"
          ],
          "answer": 0,
          "explain": "func(4)=4*func(3)=4*3*func(2)=4*3*2*func(1)=24。"
        }
      ]
    },
    {
      "id": "w2",
      "title": "二、多选题（不定项）",
      "marks": 14,
      "desc": "共 7 题，每题 2 分。每题有一个或多个正确选项，全部选对得满分，不设部分分。",
      "questions": [
        {
          "id": "w-m1",
          "type": "multi",
          "marks": 2,
          "stem": "关于字符数组与字符指针，下列说法正确的有：",
          "options": [
            "`char s[] = \"hello\";` 中的 s 可以被修改",
            "`char *p = \"hello\";` 中的 p 可以重新指向其他字符串",
            "`char *p = \"hello\";` 可以通过 p[0] = 'H' 修改字符串常量的内容",
            "`char s[] = \"hello\";` 中 sizeof(s) 为 6"
          ],
          "answer": [
            0,
            1,
            3
          ],
          "explain": "A 正确，字符数组的内容可改；B 正确，指针变量可改指向；C 错误，字符串常量通常位于只读区，修改是未定义行为；D 正确，6 个字节含结尾 \\0。"
        },
        {
          "id": "w-m2",
          "type": "multi",
          "marks": 2,
          "stem": "关于变量的生存期与作用域，下列说法正确的有：",
          "options": [
            "全局变量具有静态存储期",
            "静态局部变量在函数多次调用之间保留其值",
            "自动局部变量在离开其所在块时释放",
            "不同函数中同名的局部变量会互相覆盖"
          ],
          "answer": [
            0,
            1,
            2
          ],
          "explain": "A、B、C 正确；D 错误，不同函数中的同名局部变量是彼此独立的对象，只是名字相同。"
        },
        {
          "id": "w-m4",
          "type": "multi",
          "marks": 2,
          "stem": "关于 switch 语句，下列说法正确的有：",
          "options": [
            "switch 后的表达式可以是整型或字符型",
            "case 后面必须是整型或字符型常量表达式",
            "每个 case 都必须有 break 语句",
            "default 分支可以省略"
          ],
          "answer": [
            0,
            1,
            3
          ],
          "explain": "switch 要求整型/字符型表达式，case 要求常量；break 不是必须的（但通常需要）；default 可省略。"
        },
        {
          "id": "w-m6",
          "type": "multi",
          "marks": 2,
          "stem": "关于递归，下列说法正确的有：",
          "options": [
            "递归函数必须有终止条件，否则可能无限递归",
            "每次递归调用都会为本次调用保存局部变量和返回地址",
            "递归一定比等价的循环更节省栈空间",
            "递归层数过深可能导致栈溢出"
          ],
          "answer": [
            0,
            1,
            3
          ],
          "explain": "A、B、D 正确。递归需要终止条件；每次调用在栈上保存本次调用的信息；递归一般不会比循环更省栈空间，C 错误。"
        },
        {
          "id": "w-m7",
          "type": "multi",
          "marks": 2,
          "stem": "关于 `sizeof` 与 `strlen`，下列说法正确的有：",
          "options": [
            "`sizeof` 是运算符，结果是类型或对象所占的字节数",
            "`sizeof(\"abc\")` 的值是 4",
            "在函数内部，数组形参 `a` 的 `sizeof(a)` 等于实参数组的总字节数",
            "`strlen(\"a\\0b\")` 的值是 1"
          ],
          "answer": [
            0,
            1,
            3
          ],
          "explain": "A、B、D 正确。数组形参会退化为指针，函数内 `sizeof(a)` 得到的是指针大小，C 错误；`strlen` 遇到第一个 `\\0` 停止。"
        },
        {
          "id": "w-m8",
          "type": "multi",
          "marks": 2,
          "stem": "关于指针，下列说法正确的有：",
          "options": [
            "`int *p = NULL;` 中 p 是空指针",
            "对空指针解引用一定会导致程序立即终止",
            "`int *p, q;` 声明了 p 为指针、q 为 int",
            "`&a[0]` 与数组名 `a` 在多数表达式中表示同一地址"
          ],
          "answer": [
            0,
            2,
            3
          ],
          "explain": "A、C、D 正确。空指针解引用属于未定义行为，不保证立即终止，B 错误。"
        },
        {
          "id": "w-m9",
          "type": "multi",
          "marks": 2,
          "stem": "关于循环控制，下列说法正确的有：",
          "options": [
            "`break` 只结束最内层的循环或 `switch`",
            "`continue` 会跳过本轮循环中剩余的语句，并进入下一次迭代",
            "`do-while` 的循环体至少执行一次",
            "`for (;;)` 省略三个表达式会导致编译错误"
          ],
          "answer": [
            0,
            1,
            2
          ],
          "explain": "A、B、C 正确。`for (;;)` 是合法的无限循环写法，D 错误。"
        }
      ]
    },
    {
      "id": "w3",
      "title": "三、单项填空",
      "marks": 20,
      "desc": "共 10 空，每空 2 分。题目混合读程序写结果、写出表达式与程序片段填空。",
      "questions": [
        {
          "id": "w-k1",
          "type": "fill",
          "marks": 2,
          "stem": "写出下列程序的运行结果：____。",
          "blanks": [
            {
              "id": "w-k1-1",
              "label": "(1)",
              "answer": "19",
              "accept": [
                "19"
              ]
            }
          ],
          "explain": "i=1：case1 加1后贯穿到 case2 再加2（s=3）；i=2 加2（5）；i=3 加3（8）；i=4 加1再贯穿加2（11）；i=5 加2（13）；i=6 加6（19）。",
          "code": "#include <stdio.h>\nint main(void) {\n    int i, s = 0;\n    for (i = 1; i <= 6; i++) {\n        switch (i % 3) {\n            case 0: s += i; break;\n            case 1: s += 1;\n            case 2: s += 2; break;\n        }\n    }\n    printf(\"%d\", s);\n    return 0;\n}"
        },
        {
          "id": "w-k2",
          "type": "fill",
          "marks": 2,
          "stem": "写出下列程序的运行结果：____。",
          "blanks": [
            {
              "id": "w-k2-1",
              "label": "(2)",
              "answer": "cdef,b",
              "accept": [
                "cdef,b"
              ]
            }
          ],
          "explain": "p 指向第 3 个字符 'c'；%s 从 p 输出到结尾得到 cdef；*(p-1) 是前一个字符 'b'。",
          "code": "#include <stdio.h>\nint main(void) {\n    char s[] = \"abcdef\";\n    char *p = s + 2;\n    printf(\"%s,%c\", p, *(p - 1));\n    return 0;\n}"
        },
        {
          "id": "w-k3",
          "type": "fill",
          "marks": 2,
          "stem": "写出下列程序的运行结果：____。",
          "blanks": [
            {
              "id": "w-k3-1",
              "label": "(3)",
              "answer": "10",
              "accept": [
                "10"
              ]
            }
          ],
          "explain": "f(2026)=f(202)+6，f(202)=f(20)+2，f(20)=f(2)+0=2；所以 f(202)=4，f(2026)=10。",
          "code": "#include <stdio.h>\nint f(int n) {\n    if (n < 10) return n;\n    return f(n / 10) + n % 10;\n}\nint main(void) {\n    printf(\"%d\", f(2026));\n    return 0;\n}"
        },
        {
          "id": "w-k4",
          "type": "fill",
          "marks": 2,
          "stem": "写出下列程序的运行结果：____。",
          "blanks": [
            {
              "id": "w-k4-1",
              "label": "(4)",
              "answer": "1,3",
              "accept": [
                "1,3"
              ]
            }
          ],
          "explain": "函数 f 内的静态局部变量 a 遮蔽了全局变量 a：f(0) 后内部 a=2，f(1) 后内部 a=3；全局 a 始终为 1，b 最终为 3。",
          "code": "#include <stdio.h>\nint a = 1;\nint f(int x) {\n    static int a = 2;\n    a += x;\n    return a;\n}\nint main(void) {\n    int b = 5, i;\n    for (i = 0; i < 2; i++) b = f(i);\n    printf(\"%d,%d\", a, b);\n    return 0;\n}"
        },
        {
          "id": "w-k5",
          "type": "fill",
          "marks": 2,
          "stem": "写出下列程序的运行结果：____。",
          "blanks": [
            {
              "id": "w-k5-1",
              "label": "(5)",
              "answer": "7",
              "accept": [
                "7"
              ]
            }
          ],
          "explain": "p 指向 a[1]；p[1] 是 a[2]，值为 3；*(p + 2) 是 a[3]，值为 4；两者相加得 7。",
          "code": "#include <stdio.h>\nint main(void) {\n    int a[] = {1, 2, 3, 4};\n    int *p = a + 1;\n    printf(\"%d\", p[1] + *(p + 2));\n    return 0;\n}"
        },
        {
          "id": "w-k6",
          "type": "fill",
          "marks": 2,
          "stem": "表达式 `10 / 3 + 10 % 3` 的值是 ____。",
          "blanks": [
            {
              "id": "w-k6-1",
              "label": "(6)",
              "answer": "4",
              "accept": [
                "4"
              ]
            }
          ],
          "explain": "整数除法 10 / 3 得 3，取余 10 % 3 得 1，相加为 4。"
        },
        {
          "id": "w-k7",
          "type": "fill",
          "marks": 2,
          "stem": "已知已包含 `<string.h>`，`sizeof(\"abc\") + strlen(\"abc\")` 的值是 ____。",
          "blanks": [
            {
              "id": "w-k7-1",
              "label": "(7)",
              "answer": "7",
              "accept": [
                "7"
              ]
            }
          ],
          "explain": "`\"abc\"` 含结尾 `\\0` 共 4 字节，`strlen` 得到 3；相加为 7。"
        },
        {
          "id": "w-k8",
          "type": "fill",
          "marks": 2,
          "stem": "写出下列程序的运行结果：____。",
          "blanks": [
            {
              "id": "w-k8-1",
              "label": "(8)",
              "answer": "4",
              "accept": [
                "4"
              ]
            }
          ],
          "explain": "循环条件分别在 i 为 1、2、3 时判断：前两次为真，第三次为假；每次判断后 i 都自增，退出时 i 为 4。",
          "code": "#include <stdio.h>\nint main(void) {\n    int i = 1;\n    while (i++ < 3);\n    printf(\"%d\", i);\n    return 0;\n}"
        },
        {
          "id": "w-k9",
          "type": "fill",
          "marks": 2,
          "stem": "表达式 `!0 + (3 > 2)` 的值是 ____。",
          "blanks": [
            {
              "id": "w-k9-1",
              "label": "(9)",
              "answer": "2",
              "accept": [
                "2"
              ]
            }
          ],
          "explain": "`!0` 为 1，`3 > 2` 为 1，相加为 2。"
        },
        {
          "id": "w-k10",
          "type": "fill",
          "marks": 2,
          "stem": "写出判断整数 `n` 为偶数的 C 表达式（值为真表示偶数）：____。",
          "blanks": [
            {
              "id": "w-k10-1",
              "label": "(10)",
              "answer": "n % 2 == 0",
              "accept": [
                "n % 2 == 0",
                "!(n % 2)",
                "(n % 2) == 0"
              ]
            }
          ],
          "explain": "整数对 2 取余为 0 时是偶数；`!(n % 2)` 也可以。"
        }
      ]
    },
    {
      "id": "w4",
      "title": "四、程序填空",
      "marks": 30,
      "desc": "共 5 题，15 空，每空 2 分。填写适当的表达式或语句，使程序实现指定功能。",
      "questions": [
        {
          "id": "w-f1",
          "type": "fill",
          "marks": 6,
          "stem": "在升序数组 a（长度 n）中进行折半查找。若找到返回该元素下标，否则返回 -1。填第 (11)–(13) 空。",
          "code": "int binary_search(int a[], int n, int key) {\n    int low = 0, high = n - 1, mid;\n    while ( (11) ) {\n        mid = (low + high) / 2;\n        if (a[mid] == key) return mid;\n        if (a[mid] < key) (12) ;\n        else (13) ;\n    }\n    return -1;\n}",
          "blanks": [
            {
              "id": "w-f1-1",
              "label": "(11)",
              "answer": "low <= high",
              "accept": [
                "low <= high",
                "low<=high"
              ]
            },
            {
              "id": "w-f1-2",
              "label": "(12)",
              "answer": "low = mid + 1",
              "accept": [
                "low = mid + 1",
                "low=mid+1"
              ]
            },
            {
              "id": "w-f1-3",
              "label": "(13)",
              "answer": "high = mid - 1",
              "accept": [
                "high = mid - 1",
                "high=mid-1"
              ]
            }
          ],
          "explain": "折半查找的循环条件是 low <= high；目标比中间元素大时更新 low，否则更新 high。"
        },
        {
          "id": "w-f2",
          "type": "fill",
          "marks": 6,
          "stem": "下列函数删除字符串 s 中的所有数字字符，其余字符保持原顺序，并在末尾补字符串结束符。填第 (14)–(16) 空。",
          "code": "void del_digits(char *s) {\n    char *p = s, *q = s;\n    while (*p) {\n        if (*p < '0' || *p > '9') {\n            *q = *p;\n            (14) ;\n        }\n        (15) ;\n    }\n    (16) = '\\0';\n}",
          "blanks": [
            {
              "id": "w-f2-1",
              "label": "(14)",
              "answer": "q++",
              "accept": [
                "q++",
                "++q",
                "q=q+1",
                "q+=1"
              ]
            },
            {
              "id": "w-f2-2",
              "label": "(15)",
              "answer": "p++",
              "accept": [
                "p++",
                "++p",
                "p=p+1",
                "p+=1"
              ]
            },
            {
              "id": "w-f2-3",
              "label": "(16)",
              "answer": "*q",
              "accept": [
                "*q",
                "*(q)",
                "q[0]"
              ]
            }
          ],
          "explain": "p 负责扫描原字符串，q 负责写回保留的字符；每保留一个字符 q 前移；最后在 q 处补结束符。"
        },
        {
          "id": "w-f4",
          "type": "fill",
          "marks": 6,
          "stem": "下列函数将数组 a 的前 n 个元素原地逆序。填第 (17)–(19) 空。",
          "code": "void reverse(int a[], int n) {\n    int i = 0, j = n - 1, t;\n    while ( (17) ) {\n        t = a[i];\n        a[i] = a[j];\n        a[j] = t;\n        (18) ;\n        (19) ;\n    }\n}",
          "blanks": [
            {
              "id": "w-f4-1",
              "label": "(17)",
              "answer": "i < j",
              "accept": [
                "i < j",
                "i<j"
              ]
            },
            {
              "id": "w-f4-2",
              "label": "(18)",
              "answer": "i++",
              "accept": [
                "i++",
                "++i",
                "i = i + 1",
                "i += 1"
              ]
            },
            {
              "id": "w-f4-3",
              "label": "(19)",
              "answer": "j--",
              "accept": [
                "j--",
                "--j",
                "j = j - 1",
                "j -= 1"
              ]
            }
          ],
          "explain": "从数组两端向中间交换：i 从左端右移，j 从右端左移，直到 i >= j。"
        },
        {
          "id": "w-f5",
          "type": "fill",
          "marks": 6,
          "stem": "下列函数用递归返回数组 a 前 n 个元素之和。填第 (20)–(22) 空，假设 n ≥ 0。",
          "code": "int sum(int a[], int n) {\n    if ( (20) ) return 0;\n    return (21) + sum(a, (22) );\n}",
          "blanks": [
            {
              "id": "w-f5-1",
              "label": "(20)",
              "answer": "n == 0",
              "accept": [
                "n == 0",
                "n==0",
                "n <= 0"
              ]
            },
            {
              "id": "w-f5-2",
              "label": "(21)",
              "answer": "a[n - 1]",
              "accept": [
                "a[n - 1]",
                "a[n-1]"
              ]
            },
            {
              "id": "w-f5-3",
              "label": "(22)",
              "answer": "n - 1",
              "accept": [
                "n - 1",
                "n-1"
              ]
            }
          ],
          "explain": "递归出口是 n 为 0；否则把最后一个元素 a[n-1] 加上前 n-1 个元素的和。"
        },
        {
          "id": "w-f6",
          "type": "fill",
          "marks": 6,
          "stem": "下列函数将字符串中的小写字母改为大写，其余字符不变。填第 (23)–(25) 空。",
          "code": "void to_upper(char *s) {\n    while ( (23) ) {\n        if (*s >= 'a' && *s <= 'z')\n            *s = (24) ;\n        (25) ;\n    }\n}",
          "blanks": [
            {
              "id": "w-f6-1",
              "label": "(23)",
              "answer": "*s != '\\0'",
              "accept": [
                "*s != '\\0'",
                "*s",
                "s[0] != '\\0'"
              ]
            },
            {
              "id": "w-f6-2",
              "label": "(24)",
              "answer": "*s - 'a' + 'A'",
              "accept": [
                "*s - 'a' + 'A'",
                "*s + 'A' - 'a'",
                "*s - 32",
                "*s - ('a' - 'A')"
              ]
            },
            {
              "id": "w-f6-3",
              "label": "(25)",
              "answer": "s++",
              "accept": [
                "s++",
                "++s",
                "s = s + 1"
              ]
            }
          ],
          "explain": "循环直到字符串结束；小写字母与 `'a'` 的差值加上 `'A'` 即对应大写字母；每处理一个字符后移动指针。"
        }
      ]
    },
    {
      "id": "w5",
      "title": "五、画流程图",
      "marks": 20,
      "desc": "共 2 题，每题 10 分。用流程图描述算法，注意输入输出、分支、循环和边界处理。",
      "questions": [
        {
          "id": "w-d1",
          "type": "flowchart",
          "marks": 10,
          "stem": "输入一个不含空格的字符串 s（长度不超过 1000）。请用流程图描述判断 s 是否为回文串的算法：是则输出 1，否则输出 0。空串或单字符视为回文。",
          "reference": "算法思想：设置左右两个指针，分别指向字符串首字符和最后一个字符；向中间移动并逐对比较。若发现不相等的字符立即返回 0；全部比较完返回 1。空串或单字符视为回文。",
          "rubric": [
            "体现首尾双指针与逐对比较（4 分）",
            "正确处理相等、不等与循环终止（3 分）",
            "空串/单字符边界与输出结果正确（3 分）"
          ]
        },
        {
          "id": "w-d2",
          "type": "flowchart",
          "marks": 10,
          "stem": "输入一个非负整数 n（不超过 9 位），用流程图描述输出 n 的各位数字之和的算法。例如输入 2026，输出 10。",
          "reference": "算法思想：若 n 为 0，输出 0；否则令 sum 为 0，当 n > 0 时，把 n % 10 加到 sum，再令 n = n / 10；循环结束后输出 sum。",
          "rubric": [
            "体现 n = 0 的特判或等价的循环处理（3 分）",
            "循环中正确取个位并累加（4 分）",
            "正确更新 n、结束循环并输出（3 分）"
          ]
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
