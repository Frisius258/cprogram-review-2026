/* 2026 Fall 笔试预测卷（B）：按 2026 Fall 笔试题型重排（单选 16 + 多选 7 + 单项填空 10 + 程序填空 5 题 15 空 + 流程图 2）。
   本文件由 tools/build-written-abc.cjs 生成，修改数据后重新运行脚本。 */
(() => {
  window.EXAMS = window.EXAMS || {};
  window.EXAMS.writtenSets = window.EXAMS.writtenSets || [];
  if (window.EXAMS.written && !window.EXAMS.writtenSets.includes(window.EXAMS.written)) {
    window.EXAMS.writtenSets.push(window.EXAMS.written);
  }
  window.EXAMS.writtenSets.push({
  "id": "writtenB",
  "label": "B",
  "title": "2026 Fall 期末笔试预测卷（B）",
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
      "id": "wb1",
      "title": "一、单选题",
      "marks": 16,
      "desc": "共 16 题，每题 1 分。每题只有一个正确选项。",
      "questions": [
        {
          "id": "wb-s1",
          "type": "single",
          "marks": 1,
          "stem": "下列浮点常量写法中，合法的是：",
          "options": [
            "1.2e3",
            ".e3",
            "1.2e",
            "1.2e+"
          ],
          "answer": 0,
          "explain": "e 或 E 之前必须有数字，之后必须是整数。`1.2e3` 合法；`.e3` 缺小数部分数字，`1.2e` 与 `1.2e+` 缺少指数部分的整数。"
        },
        {
          "id": "wb-s2",
          "type": "single",
          "marks": 1,
          "stem": "执行下列代码后，输出结果是：",
          "code": "int a = 5;\nfloat b = 2;\nprintf(\"%.1f\", a / b);",
          "options": [
            "2.0",
            "2.5",
            "2",
            "3.0"
          ],
          "answer": 1,
          "explain": "a 与 b 中有一个是 float，`a/b` 按浮点除法计算，结果为 2.5，按 `%.1f` 输出仍为 2.5。"
        },
        {
          "id": "wb-s3",
          "type": "single",
          "marks": 1,
          "stem": "有定义如下，则 `sizeof(s)` 与 `strlen(s)` 的值分别是：",
          "code": "char s[] = \"A\\0B\\0C\";",
          "options": [
            "6 和 1",
            "6 和 2",
            "3 和 1",
            "5 和 1"
          ],
          "answer": 0,
          "explain": "数组包含 A、\\0、B、\\0、C 与自动补齐的结尾 \\0，共 6 字节；strlen 遇到第一个 \\0 就停止，结果为 1。"
        },
        {
          "id": "wb-s4",
          "type": "single",
          "marks": 1,
          "stem": "执行下列代码后，输出结果是：",
          "code": "char c = '5';\nprintf(\"%d\", c - '0');",
          "options": [
            "5",
            "0",
            "'5'",
            "53"
          ],
          "answer": 0,
          "explain": "字符常量是整数类型的值，`'5' - '0'` 等于 5；用 `%d` 输出整数 5。"
        },
        {
          "id": "wb-s5",
          "type": "single",
          "marks": 1,
          "stem": "执行下列代码后，输出结果是：",
          "code": "int a[3] = {1, 2, 3}, *p = a;\nprintf(\"%d\", *(p + 1) + p[2]);",
          "options": [
            "3",
            "4",
            "5",
            "6"
          ],
          "answer": 2,
          "explain": "`*(p+1)` 是 a[1]，值为 2；`p[2]` 是 a[2]，值为 3；两者之和为 5。"
        },
        {
          "id": "wb-s6",
          "type": "single",
          "marks": 1,
          "stem": "`sizeof(\"Hello\")` 的值是：",
          "options": [
            "5",
            "6",
            "7",
            "4"
          ],
          "answer": 1,
          "explain": "字符串字面量包含 5 个字符和结尾的 \\0，共 6 字节。"
        },
        {
          "id": "wb-s7",
          "type": "single",
          "marks": 1,
          "stem": "执行下列代码后，输出的结果是：",
          "code": "int a = 0, b = 0;\nif (a++ || b++);\nprintf(\"%d,%d\", a, b);",
          "options": [
            "0,0",
            "1,0",
            "0,1",
            "1,1"
          ],
          "answer": 3,
          "explain": "`a++` 取旧值 0 作为 `||` 的左操作数，a 自增为 1；左操作数为 0，`||` 仍需计算右操作数，b 自增为 1。结果为 1,1。"
        },
        {
          "id": "wb-s8",
          "type": "single",
          "marks": 1,
          "stem": "执行下列代码后，输出的结果是：",
          "code": "char c = 'B';\nswitch (c) {\n    case 'A': putchar('1');\n    case 'B': putchar('2');\n    case 'C': putchar('3'); break;\n    default: putchar('4');\n}",
          "options": [
            "2",
            "23",
            "3",
            "123"
          ],
          "answer": 1,
          "explain": "c 为 B，执行 case B 的 putchar('2') 后没有 break，继续执行 case C 的 putchar('3')，遇到 break 结束。输出 23。"
        },
        {
          "id": "wb-s9",
          "type": "single",
          "marks": 1,
          "stem": "执行下列代码后，输出结果是：",
          "code": "int a[2][3] = {{1, 2, 3}, {4, 5, 6}};\nint (*p)[3] = a;\nprintf(\"%d\", *(*(p + 1) + 2));",
          "options": [
            "3",
            "4",
            "6",
            "5"
          ],
          "answer": 2,
          "explain": "p 指向含 3 个 int 的数组；`*(p+1)` 是第二行，再取第 3 个元素，得到 a[1][2] = 6。"
        },
        {
          "id": "wb-s10",
          "type": "single",
          "marks": 1,
          "stem": "执行下列代码后，输出结果是：",
          "code": "char *p = \"abcdef\";\np += 2;\nprintf(\"%s\", p);",
          "options": [
            "ab",
            "cdef",
            "bcde",
            "def"
          ],
          "answer": 1,
          "explain": "p 原指向字符串首字符，加 2 后指向字符 'c'，从该位置输出字符串得到 cdef。"
        },
        {
          "id": "wb-s11",
          "type": "single",
          "marks": 1,
          "stem": "下列递归函数 `f(4)` 的返回值是：",
          "code": "int f(int n) {\n    if (n == 0) return 0;\n    return n + f(n - 1);\n}",
          "options": [
            "10",
            "24",
            "4",
            "9"
          ],
          "answer": 0,
          "explain": "f(4)=4+f(3)=4+3+f(2)=4+3+2+f(1)=4+3+2+1+f(0)=10。"
        },
        {
          "id": "wb-s12",
          "type": "single",
          "marks": 1,
          "stem": "执行下列语句后，输出结果是（选项后括号内注明空格数）：",
          "code": "printf(\"[%5.2f]\", 3.14159);",
          "options": [
            "[3.14]（0 个空格）",
            "[ 3.14]（1 个空格）",
            "[  3.14]（2 个空格）",
            "[3.14159]（0 个空格）"
          ],
          "answer": 1,
          "explain": "`%5.2f` 总宽度为 5，保留两位小数；3.14 占 4 个字符，前面补 1 个空格。"
        },
        {
          "id": "wb-s13",
          "type": "single",
          "marks": 1,
          "stem": "下列字符数组的定义或赋值中，不合法的是：",
          "options": [
            "`char s[5] = \"abcd\";`",
            "`char s[] = \"abcd\";`",
            "`char s[4] = \"abc\";`",
            "`char s[5]; s = \"abcd\";`"
          ],
          "answer": 3,
          "explain": "A、B、C 都能完成字符数组的初始化；D 中数组名不能被整体赋值，只能逐元素赋值或使用初始化器。"
        },
        {
          "id": "wb-s14",
          "type": "single",
          "marks": 1,
          "stem": "执行下列代码后，输出结果是：",
          "options": [
            "10",
            "1",
            "3",
            "6"
          ],
          "answer": 1,
          "explain": "i 为 0 时加 0，i 为 1 时加 1；i 为 2 时执行 break，循环结束，s 为 1。",
          "code": "int i, s = 0;\nfor (i = 0; i < 5; i++) {\n    if (i == 2) break;\n    s += i;\n}\nprintf(\"%d\", s);"
        },
        {
          "id": "wb-s15",
          "type": "single",
          "marks": 1,
          "stem": "执行下列代码后，输出结果是：",
          "options": [
            "3",
            "7",
            "0",
            "编译错误"
          ],
          "answer": 1,
          "explain": "形参 p 接收 x 的地址，通过 `*p = 7` 修改了 x 的值；实参传递的是地址，因此输出 7。",
          "code": "void set(int *p) {\n    *p = 7;\n}\nint main(void) {\n    int x = 3;\n    set(&x);\n    printf(\"%d\", x);\n    return 0;\n}"
        },
        {
          "id": "wb-s16",
          "type": "single",
          "marks": 1,
          "stem": "执行下列代码后，输出结果是：",
          "options": [
            "5,2",
            "5,3",
            "2,3",
            "3,2"
          ],
          "answer": 0,
          "explain": "函数按值传递，x、y 是 a、b 的副本；函数内修改 x 不影响 a。f 返回 5，a 仍为 2。",
          "code": "int f(int x, int y) {\n    x = x + y;\n    return x;\n}\nint main(void) {\n    int a = 2, b = 3;\n    printf(\"%d,%d\", f(a, b), a);\n    return 0;\n}"
        }
      ]
    },
    {
      "id": "wb2",
      "title": "二、多选题（不定项）",
      "marks": 14,
      "desc": "共 7 题，每题 2 分。每题有一个或多个正确选项，全部选对得满分，不设部分分。",
      "questions": [
        {
          "id": "wb-m1",
          "type": "multi",
          "marks": 2,
          "stem": "关于数组与指针，下列说法正确的有：",
          "options": [
            "数组名在表达式中通常转换为指向首元素的指针",
            "`int a[3]; a++;` 是合法语句",
            "`int (*p)[3]` 可以接收二维数组 `int a[2][3]` 的数组名 `a`",
            "`char s[] = \"abc\"; sizeof(s)` 的值为 4"
          ],
          "answer": [
            0,
            2,
            3
          ],
          "explain": "数组名在多数表达式中转换为指向首元素的指针，但本身不能自增；二维数组名 `a` 的类型为 `int (*)[3]`，可以赋给 `int (*p)[3]`；`char s[]=\"abc\"` 占 4 字节（含结尾 \\0）。"
        },
        {
          "id": "wb-m3",
          "type": "multi",
          "marks": 2,
          "stem": "关于函数与作用域，下列说法正确的有：",
          "options": [
            "函数定义不能嵌套在另一个函数定义内部",
            "数组作为形参时，函数内 `sizeof(形参)` 得到原数组的总字节数",
            "静态局部变量只初始化一次，函数多次调用之间保留其值",
            "函数可以返回指针类型的值"
          ],
          "answer": [
            0,
            2,
            3
          ],
          "explain": "A、C、D 正确；B 错误：数组形参会退化为指针，函数内 `sizeof(形参)` 得到指针大小。"
        },
        {
          "id": "wb-m4",
          "type": "multi",
          "marks": 2,
          "stem": "关于字符串常量与字符数组，下列说法正确的有：",
          "options": [
            "`char s[] = \"abc\";` 可以通过 `s[0] = 'A';` 修改其内容",
            "`char *p = \"abc\";` 可以通过 `p[0] = 'A';` 修改字符串常量",
            "`strlen(\"abc\")` 的值为 3",
            "`strcmp(\"abc\", \"abc\")` 的值为 0"
          ],
          "answer": [
            0,
            2,
            3
          ],
          "explain": "A 正确，字符数组内容可改；B 错误，字符串常量通常位于只读区，修改是未定义行为；C、D 正确。"
        },
        {
          "id": "wb-m5",
          "type": "multi",
          "marks": 2,
          "stem": "设 `char s[20]; int x;`，关于 `scanf` 与 `printf`，下列说法正确的有：",
          "options": [
            "`scanf(\"%d\", &x)` 中 x 应为 int 类型",
            "`printf(\"%s\", s)` 中 s 可以是字符数组名",
            "用 `%s` 读入字符串时，字符数组名前不需要再加 `&`",
            "`printf(\"%c\", \"A\")` 能正确输出字符 A"
          ],
          "answer": [
            0,
            1,
            2
          ],
          "explain": "A、B、C 正确；D 错误，`%c` 需要一个字符值，应写成 `'A'`，字符串字面量 `\"A\"` 是字符指针，类型不匹配。"
        },
        {
          "id": "wb-m6",
          "type": "multi",
          "marks": 2,
          "stem": "关于递归函数，下列说法正确的有：",
          "options": [
            "递归函数必须有终止条件",
            "递归调用会占用调用栈空间",
            "递归函数中不能出现两个或更多递归调用",
            "递归深度过大可能导致栈溢出"
          ],
          "answer": [
            0,
            1,
            3
          ],
          "explain": "A、B、D 正确。递归函数中可以有多个递归调用（如斐波那契），C 错误。"
        },
        {
          "id": "wb-m7",
          "type": "multi",
          "marks": 2,
          "stem": "关于数组，下列说法正确的有：",
          "options": [
            "`int a[3];` 中合法下标为 0、1、2",
            "数组名可以作为实参传给 `int *` 形参",
            "`int a[3] = {1, 2, 3};` 可以用 `a = ...` 整体重新赋值",
            "二维数组 `int a[2][3]` 的每一行在内存中连续存放"
          ],
          "answer": [
            0,
            1,
            3
          ],
          "explain": "A、B、D 正确。数组名不能作为赋值运算符的左操作数，C 错误。"
        },
        {
          "id": "wb-m8",
          "type": "multi",
          "marks": 2,
          "stem": "关于运算符，下列说法正确的有：",
          "options": [
            "`%` 运算符的两个操作数都必须是整数",
            "`&&` 和 `||` 具有短路求值特性",
            "`++` 可以用于字符变量",
            "`&&` 的运算结果可能是大于 1 的整数"
          ],
          "answer": [
            0,
            1,
            2
          ],
          "explain": "A、B、C 正确。`&&` 的结果只能是 0 或 1，D 错误。"
        }
      ]
    },
    {
      "id": "wb3",
      "title": "三、单项填空",
      "marks": 20,
      "desc": "共 10 空，每空 2 分。题目混合读程序写结果、写出表达式与程序片段填空。",
      "questions": [
        {
          "id": "wb-k1",
          "type": "fill",
          "marks": 2,
          "stem": "写出下列程序的运行结果：____。",
          "blanks": [
            {
              "id": "wb-k1-1",
              "label": "(1)",
              "answer": "15",
              "accept": [
                "15"
              ]
            }
          ],
          "explain": "p 从 a[1] 开始，条件 p < a+4 使 p 依次指向 a[1]、a[2]、a[3]，对应值 3、5、7，累加得 15。",
          "code": "#include <stdio.h>\nint main(void) {\n    int a[] = {1, 3, 5, 7, 9};\n    int *p = a + 1;\n    int s = 0;\n    for (; p < a + 4; p++) s += *p;\n    printf(\"%d\", s);\n    return 0;\n}"
        },
        {
          "id": "wb-k2",
          "type": "fill",
          "marks": 2,
          "stem": "写出下列程序的运行结果：____。",
          "blanks": [
            {
              "id": "wb-k2-1",
              "label": "(2)",
              "answer": "11",
              "accept": [
                "11"
              ]
            }
          ],
          "explain": "f(407)=f(40)+7，f(40)=f(4)+0=4，因此 f(407)=4+0+7=11。",
          "code": "#include <stdio.h>\nint f(int n) {\n    if (n < 10) return n;\n    return n % 10 + f(n / 10);\n}\nint main(void) {\n    printf(\"%d\", f(407));\n    return 0;\n}"
        },
        {
          "id": "wb-k3",
          "type": "fill",
          "marks": 2,
          "stem": "写出下列程序的运行结果：____。",
          "blanks": [
            {
              "id": "wb-k3-1",
              "label": "(3)",
              "answer": "26",
              "accept": [
                "26"
              ]
            }
          ],
          "explain": "p 从 a[0] 遍历到 a[3]，累加 2 + 5 + 8 + 11 = 26。",
          "code": "#include <stdio.h>\nint main(void) {\n    int a[] = {2, 5, 8, 11}, *p = a, s = 0;\n    while (p < a + 4) {\n        s += *p;\n        p++;\n    }\n    printf(\"%d\", s);\n    return 0;\n}"
        },
        {
          "id": "wb-k4",
          "type": "fill",
          "marks": 2,
          "stem": "写出下列程序的运行结果：____。",
          "blanks": [
            {
              "id": "wb-k4-1",
              "label": "(4)",
              "answer": "4",
              "accept": [
                "4"
              ]
            }
          ],
          "explain": "偶数被 `continue` 跳过，只累加 1 和 3，结果为 4。",
          "code": "#include <stdio.h>\nint main(void) {\n    int i, s = 0;\n    for (i = 0; i < 5; i++) {\n        if (i % 2 == 0) continue;\n        s += i;\n    }\n    printf(\"%d\", s);\n    return 0;\n}"
        },
        {
          "id": "wb-k5",
          "type": "fill",
          "marks": 2,
          "stem": "写出下列程序的运行结果：____。",
          "blanks": [
            {
              "id": "wb-k5-1",
              "label": "(5)",
              "answer": "b,4",
              "accept": [
                "b,4"
              ]
            }
          ],
          "explain": "p 指向字符 b，`*p` 输出 b；从 b 开始到末尾的长度为 4。",
          "code": "#include <stdio.h>\n#include <string.h>\nint main(void) {\n    char s[] = \"abcde\";\n    char *p = s + 1;\n    printf(\"%c,%d\", *p, (int)strlen(p));\n    return 0;\n}"
        },
        {
          "id": "wb-k6",
          "type": "fill",
          "marks": 2,
          "stem": "表达式 `7 / 2 + 7 % 2` 的值是 ____。",
          "blanks": [
            {
              "id": "wb-k6-1",
              "label": "(6)",
              "answer": "4",
              "accept": [
                "4"
              ]
            }
          ],
          "explain": "7 / 2 得 3，7 % 2 得 1，相加为 4。"
        },
        {
          "id": "wb-k7",
          "type": "fill",
          "marks": 2,
          "stem": "写出下列程序的运行结果：____。",
          "blanks": [
            {
              "id": "wb-k7-1",
              "label": "(7)",
              "answer": "0",
              "accept": [
                "0"
              ]
            }
          ],
          "explain": "初始化列表只给出前两个元素，其余元素自动初始化为 0，因此 a[3] 为 0。",
          "code": "#include <stdio.h>\nint main(void) {\n    int a[4] = {1, 2};\n    printf(\"%d\", a[3]);\n    return 0;\n}"
        },
        {
          "id": "wb-k8",
          "type": "fill",
          "marks": 2,
          "stem": "写出下列程序的运行结果：____。",
          "blanks": [
            {
              "id": "wb-k8-1",
              "label": "(8)",
              "answer": "0",
              "accept": [
                "0"
              ]
            }
          ],
          "explain": "循环执行后 i 依次变为 5、2、1、0；条件 0 > 0 为假，退出时 i 为 0。",
          "code": "#include <stdio.h>\nint main(void) {\n    int i;\n    for (i = 10; i > 0; i /= 2);\n    printf(\"%d\", i);\n    return 0;\n}"
        },
        {
          "id": "wb-k9",
          "type": "fill",
          "marks": 2,
          "stem": "写出下列程序的运行结果：____。",
          "blanks": [
            {
              "id": "wb-k9-1",
              "label": "(9)",
              "answer": "6",
              "accept": [
                "6"
              ]
            }
          ],
          "explain": "f(3) = 3 * f(2) = 3 * 2 * f(1) = 3 * 2 * 1 = 6。",
          "code": "#include <stdio.h>\nint f(int n) {\n    if (n < 2) return 1;\n    return n * f(n - 1);\n}\nint main(void) {\n    printf(\"%d\", f(3));\n    return 0;\n}"
        },
        {
          "id": "wb-k10",
          "type": "fill",
          "marks": 2,
          "stem": "写出下列程序的运行结果：____。",
          "blanks": [
            {
              "id": "wb-k10-1",
              "label": "(10)",
              "answer": "8",
              "accept": [
                "8"
              ]
            }
          ],
          "explain": "乘法优先于加法，b * 2 为 6，再加 a 得 8。",
          "code": "#include <stdio.h>\nint main(void) {\n    int a = 2, b = 3;\n    printf(\"%d\", a + b * 2);\n    return 0;\n}"
        }
      ]
    },
    {
      "id": "wb4",
      "title": "四、程序填空",
      "marks": 30,
      "desc": "共 5 题，15 空，每空 2 分。填写适当的表达式或语句，使程序实现指定功能。",
      "questions": [
        {
          "id": "wb-f1",
          "type": "fill",
          "marks": 6,
          "stem": "下列函数用指针遍历数组，返回数组 a 中 n 个元素之和。填第 (11)–(13) 空；每空只写一条表达式或语句。",
          "code": "int sum_array(int *a, int n) {\n    int s = 0;\n    (11) ;\n    for (; p < a + n; p++)\n        s += (12) ;\n    return (13) ;\n}",
          "blanks": [
            {
              "id": "wb-f1-1",
              "label": "(11)",
              "answer": "int *p = a",
              "accept": [
                "int *p = a",
                "int*p=a"
              ]
            },
            {
              "id": "wb-f1-2",
              "label": "(12)",
              "answer": "*p",
              "accept": [
                "*p",
                "*(p)",
                "p[0]"
              ]
            },
            {
              "id": "wb-f1-3",
              "label": "(13)",
              "answer": "s",
              "accept": [
                "s"
              ]
            }
          ],
          "explain": "定义指针 p 指向数组首元素；循环中通过 *p 取当前元素；最后返回累加和 s。"
        },
        {
          "id": "wb-f3",
          "type": "fill",
          "marks": 6,
          "stem": "下列函数用辗转相除法求非负整数 a、b 的最大公约数。填第 (14)–(16) 空。",
          "code": "int gcd(int a, int b) {\n    while ( (14) ) {\n        int t = (15) ;\n        a = b;\n        b = t;\n    }\n    return (16) ;\n}",
          "blanks": [
            {
              "id": "wb-f3-1",
              "label": "(14)",
              "answer": "b != 0",
              "accept": [
                "b != 0",
                "b!=0"
              ]
            },
            {
              "id": "wb-f3-2",
              "label": "(15)",
              "answer": "a % b",
              "accept": [
                "a % b",
                "a%b"
              ]
            },
            {
              "id": "wb-f3-3",
              "label": "(16)",
              "answer": "a",
              "accept": [
                "a"
              ]
            }
          ],
          "explain": "当 b 不为 0 时反复用余数替换：t = a % b，a = b，b = t；循环结束时 a 即为最大公约数。"
        },
        {
          "id": "wb-f4",
          "type": "fill",
          "marks": 6,
          "stem": "下列函数统计字符 c 在字符串 s 中出现的次数。填第 (17)–(19) 空。",
          "code": "int count_char(char *s, char c) {\n    int n = 0;\n    while ( (17) ) {\n        if ( (18) ) n++;\n        (19) ;\n    }\n    return n;\n}",
          "blanks": [
            {
              "id": "wb-f4-1",
              "label": "(17)",
              "answer": "*s != '\\0'",
              "accept": [
                "*s != '\\0'",
                "*s",
                "s[0] != '\\0'"
              ]
            },
            {
              "id": "wb-f4-2",
              "label": "(18)",
              "answer": "*s == c",
              "accept": [
                "*s == c",
                "c == *s"
              ]
            },
            {
              "id": "wb-f4-3",
              "label": "(19)",
              "answer": "s++",
              "accept": [
                "s++",
                "++s",
                "s = s + 1"
              ]
            }
          ],
          "explain": "遍历字符串直到结束符；当前字符等于 c 时计数加 1；每轮移动指针。"
        },
        {
          "id": "wb-f5",
          "type": "fill",
          "marks": 6,
          "stem": "下列函数交换矩阵 a 的第 r1 行和第 r2 行，矩阵有 3 列。填第 (20)–(22) 空。",
          "code": "void swap_rows(int a[][3], int r1, int r2) {\n    int j, t;\n    for (j = 0; (20) ; j++) {\n        t = a[r1][j];\n        (21) = a[r2][j];\n        (22) = t;\n    }\n}",
          "blanks": [
            {
              "id": "wb-f5-1",
              "label": "(20)",
              "answer": "j < 3",
              "accept": [
                "j < 3",
                "j<3"
              ]
            },
            {
              "id": "wb-f5-2",
              "label": "(21)",
              "answer": "a[r1][j]",
              "accept": [
                "a[r1][j]"
              ]
            },
            {
              "id": "wb-f5-3",
              "label": "(22)",
              "answer": "a[r2][j]",
              "accept": [
                "a[r2][j]"
              ]
            }
          ],
          "explain": "逐列交换两行元素：先用 t 保存 a[r1][j]，把 a[r2][j] 写入 a[r1][j]，再把 t 写入 a[r2][j]。"
        },
        {
          "id": "wb-f6",
          "type": "fill",
          "marks": 6,
          "stem": "下列函数在数组 a 的前 n 个元素中顺序查找 x，返回第一次出现的下标；不存在则返回 -1。填第 (23)–(25) 空。",
          "code": "int find_first(int a[], int n, int x) {\n    int i;\n    for (i = 0; i < n; i++)\n        if ( (23) ) return (24) ;\n    return (25) ;\n}",
          "blanks": [
            {
              "id": "wb-f6-1",
              "label": "(23)",
              "answer": "a[i] == x",
              "accept": [
                "a[i] == x",
                "x == a[i]"
              ]
            },
            {
              "id": "wb-f6-2",
              "label": "(24)",
              "answer": "i",
              "accept": [
                "i"
              ]
            },
            {
              "id": "wb-f6-3",
              "label": "(25)",
              "answer": "-1",
              "accept": [
                "-1"
              ]
            }
          ],
          "explain": "顺序检查每个元素，遇到等于 x 的元素立即返回当前下标；循环结束仍未找到则返回 -1。"
        }
      ]
    },
    {
      "id": "wb5",
      "title": "五、画流程图",
      "marks": 20,
      "desc": "共 2 题，每题 10 分。用流程图描述算法，注意输入输出、分支、循环和边界处理。",
      "questions": [
        {
          "id": "wb-d1",
          "type": "flowchart",
          "marks": 10,
          "stem": "输入一个按非降序排列的整型数组 a（长度 n）和目标值 key。请用流程图描述返回第一个大于或等于 key 的元素下标的算法；若所有元素都小于 key，返回 n。",
          "reference": "算法思想：把搜索范围设为 [low, high)，初始 low=0、high=n。每轮取 mid=(low+high)/2；若 a[mid] < key，说明答案在 mid 右侧，令 low=mid+1；否则答案在 mid 或其左侧，令 high=mid。循环结束时 low 即为第一个大于或等于 key 的位置。",
          "rubric": [
            "流程体现 [low, high) 折半区间与终止条件（4 分）",
            "正确写出 mid 与比较分支（3 分）",
            "返回位置正确（3 分）"
          ]
        },
        {
          "id": "wb-d2",
          "type": "flowchart",
          "marks": 10,
          "stem": "输入整数 n（1 ≤ n ≤ 100）及 n 个整数（依次存入数组 a），用流程图描述找出最大值及其第一次出现的下标并输出的算法。",
          "reference": "算法思想：读入 n 和数组 a，令 max 为 a[0]、idx 为 0；从 i = 1 到 n - 1 依次检查 a[i]，只有当 a[i] > max 时才更新 max 和 idx，以保证保留第一次出现的最大值；最后输出 max 和 idx。",
          "rubric": [
            "读入数组并正确初始化最大值及下标（4 分）",
            "遍历比较并只更新第一次出现的最大值（3 分）",
            "输出最大值与下标，边界正确（3 分）"
          ]
        }
      ]
    }
  ]
});
})();
