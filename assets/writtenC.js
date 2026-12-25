/* 2026 Fall 笔试预测卷（C）：按 2026 Fall 笔试题型重排（单选 16 + 多选 7 + 单项填空 10 + 程序填空 5 题 15 空 + 流程图 2）。
   本文件由 tools/build-written-abc.cjs 生成，修改数据后重新运行脚本。 */
(() => {
  window.EXAMS = window.EXAMS || {};
  window.EXAMS.writtenSets = window.EXAMS.writtenSets || [];
  if (window.EXAMS.written && !window.EXAMS.writtenSets.includes(window.EXAMS.written)) {
    window.EXAMS.writtenSets.push(window.EXAMS.written);
  }
  window.EXAMS.writtenSets.push({
  "id": "writtenC",
  "label": "C",
  "title": "2026 Fall 期末笔试预测卷（C）",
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
      "id": "wc1",
      "title": "一、单选题",
      "marks": 16,
      "desc": "共 16 题，每题 1 分。每题只有一个正确选项。",
      "questions": [
        {
          "id": "wc-s1",
          "type": "single",
          "marks": 1,
          "stem": "执行下列代码后，输出结果是：",
          "code": "unsigned char c = 250;\nc += 10;\nprintf(\"%d\", c);",
          "options": [
            "4",
            "260",
            "10",
            "0"
          ],
          "answer": 0,
          "explain": "unsigned char 通常占 8 位，赋值时按模 256 转换；250+10=260，超出范围后结果为 4。"
        },
        {
          "id": "wc-s2",
          "type": "single",
          "marks": 1,
          "stem": "执行下列代码后，输出结果是：",
          "code": "int a = 10;\nprintf(\"%d\", a / 3 + a % 3);",
          "options": [
            "3",
            "4",
            "5",
            "6"
          ],
          "answer": 1,
          "explain": "10/3 是整数除法，结果为 3；10%3 为 1；相加得 4。"
        },
        {
          "id": "wc-s3",
          "type": "single",
          "marks": 1,
          "stem": "执行下列代码后，输出结果是：",
          "code": "int a[5] = {0};\nprintf(\"%d\", a[4]);",
          "options": [
            "0",
            "4",
            "5",
            "不确定"
          ],
          "answer": 0,
          "explain": "初始化列表只有一个 0，其余元素自动初始化为 0；a[4] 的值为 0。"
        },
        {
          "id": "wc-s4",
          "type": "single",
          "marks": 1,
          "stem": "执行下列代码后，输出结果是：",
          "code": "int x = 4, y;\ny = x > 3 ? x * 2 : x + 1;\nprintf(\"%d\", y);",
          "options": [
            "5",
            "8",
            "9",
            "4"
          ],
          "answer": 1,
          "explain": "x>3 成立，条件表达式取 x*2 的值，即 8。"
        },
        {
          "id": "wc-s5",
          "type": "single",
          "marks": 1,
          "stem": "执行下列代码后，输出结果是：",
          "code": "char c = 'A';\nprintf(\"%c\", c + 2);",
          "options": [
            "A",
            "B",
            "C",
            "67"
          ],
          "answer": 2,
          "explain": "'A' 的整数值加 2 得 'C' 对应的编码；用 `%c` 输出字符 C。"
        },
        {
          "id": "wc-s6",
          "type": "single",
          "marks": 1,
          "stem": "执行下列代码后，输出结果是：",
          "code": "int a[] = {5, 3, 1}, *p = a;\nprintf(\"%d\", *(p + 2));",
          "options": [
            "5",
            "3",
            "1",
            "地址值"
          ],
          "answer": 2,
          "explain": "p 指向 a[0]；`*(p+2)` 等价于 a[2]，值为 1。"
        },
        {
          "id": "wc-s7",
          "type": "single",
          "marks": 1,
          "stem": "执行下列代码后，输出结果是：",
          "code": "int i;\nfor (i = 0; i < 5; i++) {\n    if (i % 2 == 0) continue;\n}\nprintf(\"%d\", i);",
          "options": [
            "4",
            "5",
            "3",
            "0"
          ],
          "answer": 1,
          "explain": "continue 只结束本轮循环，循环变量仍按 i++ 更新；循环在 i=5 时结束，最终 i 为 5。"
        },
        {
          "id": "wc-s8",
          "type": "single",
          "marks": 1,
          "stem": "执行下列代码后，输出结果是：",
          "code": "int f(int n) {\n    return n < 2 ? n : f(n - 1) + f(n - 2);\n}\nprintf(\"%d\", f(5));",
          "options": [
            "5",
            "8",
            "3",
            "13"
          ],
          "answer": 0,
          "explain": "按斐波那契递推计算：f(2)=1，f(3)=2，f(4)=3，f(5)=5。"
        },
        {
          "id": "wc-s9",
          "type": "single",
          "marks": 1,
          "stem": "执行下列代码后，输出结果是：",
          "code": "char s[5] = \"abcd\";\nprintf(\"%s\", s + 1);",
          "options": [
            "abcd",
            "bcd",
            "cd",
            "abc"
          ],
          "answer": 1,
          "explain": "`s+1` 指向字符 'b'；从该地址输出字符串得到 bcd。"
        },
        {
          "id": "wc-s12",
          "type": "single",
          "marks": 1,
          "stem": "执行下列代码后，输出结果是：",
          "code": "char *p = \"hello\";\np++;\nprintf(\"%s\", p);",
          "options": [
            "hello",
            "ello",
            "h",
            "hello 的地址"
          ],
          "answer": 1,
          "explain": "p 指向字符串首字符，自增后指向 'e'，从该位置输出字符串得到 ello。"
        },
        {
          "id": "wc-s13",
          "type": "single",
          "marks": 1,
          "stem": "执行下列代码后，输出结果是：",
          "options": [
            "0",
            "1",
            "2",
            "3"
          ],
          "answer": 1,
          "explain": "`a < b < c` 按从左到右结合，等价于 `(a < b) < c`：`a < b` 为 1，`1 < 3` 为真，所以输出 1。",
          "code": "int a = 1, b = 2, c = 3;\nprintf(\"%d\", a < b < c);"
        },
        {
          "id": "wc-s14",
          "type": "single",
          "marks": 1,
          "stem": "执行下列代码后，输出结果是：",
          "options": [
            "10",
            "20",
            "30",
            "40"
          ],
          "answer": 2,
          "explain": "p 指向 a[1]，`*p` 为 20；`*(p - 1)` 是 a[0]，值为 10；相加为 30。",
          "code": "int a[] = {10, 20, 30};\nint *p = &a[1];\nprintf(\"%d\", *p + *(p - 1));"
        },
        {
          "id": "wc-s15",
          "type": "single",
          "marks": 1,
          "stem": "执行下列代码后，输出结果是：",
          "options": [
            "1",
            "3",
            "4",
            "5"
          ],
          "answer": 1,
          "explain": "同类型指针相减得到相隔的元素个数；p 指向 a[4]，q 指向 a[1]，相差 3 个元素。",
          "code": "int a[] = {1, 2, 3, 4, 5};\nint *p = a + 4, *q = a + 1;\nprintf(\"%d\", (int)(p - q));"
        },
        {
          "id": "wc-s16",
          "type": "single",
          "marks": 1,
          "stem": "执行下列代码后，输出结果是：",
          "options": [
            "h",
            "e",
            "l",
            "hello"
          ],
          "answer": 1,
          "explain": "`s + 1` 指向字符 e，`*(s + 1)` 取出该字符，用 `%c` 输出 e。",
          "code": "char s[] = \"hello\";\nprintf(\"%c\", *(s + 1));"
        },
        {
          "id": "wc-s17",
          "type": "single",
          "marks": 1,
          "stem": "执行下列代码后，输出结果是：",
          "options": [
            "012",
            "123",
            "0",
            "0123"
          ],
          "answer": 0,
          "explain": "`i++` 先按当前值输出再自增；i 为 0、1、2 时各输出一次，循环结束后 i 为 3，但循环体不再执行。",
          "code": "int i = 0;\nwhile (i < 3) printf(\"%d\", i++);"
        },
        {
          "id": "wc-s18",
          "type": "single",
          "marks": 1,
          "stem": "执行下列代码后，输出结果是：",
          "options": [
            "3",
            "4",
            "5",
            "6"
          ],
          "answer": 3,
          "explain": "`a[1][2]` 是第二行第三列的元素，值为 6。",
          "code": "int a[2][3] = {{1, 2, 3}, {4, 5, 6}};\nprintf(\"%d\", a[1][2]);"
        }
      ]
    },
    {
      "id": "wc2",
      "title": "二、多选题（不定项）",
      "marks": 14,
      "desc": "共 7 题，每题 2 分。每题有一个或多个正确选项，全部选对得满分，不设部分分。",
      "questions": [
        {
          "id": "wc-m1",
          "type": "multi",
          "marks": 2,
          "stem": "关于 printf 与 scanf 的格式说明，下列说法正确的有：",
          "options": [
            "`printf(\"%f\", x)` 中 x 应为 double 或 float",
            "`scanf(\"%d\", &x)` 中 x 应为 int 类型",
            "`printf(\"%s\", \"abc\")` 可以输出字符串常量",
            "`scanf(\"%f\", &x)` 可用于输入 double 类型变量"
          ],
          "answer": [
            0,
            1,
            2
          ],
          "explain": "printf 的 `%f` 对应 double（float 会自动提升）；scanf 的 `%f` 对应 float*，输入 double 应使用 `%lf`。"
        },
        {
          "id": "wc-m2",
          "type": "multi",
          "marks": 2,
          "stem": "关于变量的存储类型与生存期，下列说法正确的有：",
          "options": [
            "自动局部变量在离开其所在块时释放",
            "静态局部变量在函数多次调用之间保留其值",
            "全局变量具有静态存储期",
            "register 变量可以对其使用取地址运算符 &"
          ],
          "answer": [
            0,
            1,
            2
          ],
          "explain": "A、B、C 正确。register 变量请求放在寄存器中，不能使用 `&` 取地址。"
        },
        {
          "id": "wc-m4",
          "type": "multi",
          "marks": 2,
          "stem": "关于字符常量与字符类型，下列说法正确的有：",
          "options": [
            "字符常量如 `'A'` 在 C 中的类型是 int",
            "`char` 类型一定能表示 0–255",
            "`'\\0'` 是空字符，其整数值为 0",
            "字符 `'0'` 与整数 `0` 完全等价"
          ],
          "answer": [
            0,
            2
          ],
          "explain": "A、C 正确。普通 `char` 可能是有符号的，并不能保证表示 0–255；`'0'` 的编码值是 48，不等于整数 0，D 错误。"
        },
        {
          "id": "wc-m5",
          "type": "multi",
          "marks": 2,
          "stem": "关于循环，下列说法正确的有：",
          "options": [
            "`while` 循环先判断条件，再决定是否执行循环体",
            "`do-while` 循环体至少执行一次",
            "`do-while` 的 `while (...)` 后必须有分号",
            "`while (0)` 会执行一次循环体"
          ],
          "answer": [
            0,
            1,
            2
          ],
          "explain": "A、B、C 正确。`while (0)` 条件一开始就为假，循环体一次也不执行，D 错误。"
        },
        {
          "id": "wc-m6",
          "type": "multi",
          "marks": 2,
          "stem": "关于函数，下列说法正确的有：",
          "options": [
            "C 语言中函数定义可以嵌套在另一个函数定义内部",
            "函数形参在函数调用时创建，函数返回时销毁",
            "数组形参在函数内部可以用 `sizeof` 得到实参数组的元素个数",
            "函数可以返回指针类型的值"
          ],
          "answer": [
            1,
            3
          ],
          "explain": "B、D 正确。标准 C 不允许函数定义嵌套；数组形参退化为指针，`sizeof` 得到指针大小，A、C 错误。"
        },
        {
          "id": "wc-m7",
          "type": "multi",
          "marks": 2,
          "stem": "关于字符数组与字符串，下列说法正确的有：",
          "options": [
            "`char s[5] = \"abcd\";` 合法",
            "`char s[3] = \"abcd\";` 合法",
            "`char s[] = \"abcd\";` 的 `sizeof(s)` 为 5",
            "对 `char s[5] = \"abcd\";`，`strlen(s)` 为 4"
          ],
          "answer": [
            0,
            2,
            3
          ],
          "explain": "A、C、D 正确。B 中数组只有 3 个元素，无法容纳 4 个字符，初始值过多。"
        },
        {
          "id": "wc-m8",
          "type": "multi",
          "marks": 2,
          "stem": "关于字符数组与指针，下列说法正确的有：",
          "options": [
            "`char s[5] = \"abcd\";` 中，`s` 在多数表达式中会转换为指向 `s[0]` 的指针",
            "函数形参写成 `char s[]` 时，在函数内 `sizeof(s)` 得到实参数组的总字节数",
            "`char s[5]; s = \"abcd\";` 可以完成整个数组的赋值",
            "表达式 `&s[0]` 的类型是 `char[5]`"
          ],
          "answer": [
            0
          ],
          "explain": "A 正确，数组名在多数表达式中退化为指向首元素的指针；数组形参实际是指针，`sizeof(s)` 得到指针大小，B 错误；数组名不能作为赋值左操作数，C 错误；`&s[0]` 的类型是 `char *`，不是 `char[5]`，D 错误。"
        }
      ]
    },
    {
      "id": "wc3",
      "title": "三、单项填空",
      "marks": 20,
      "desc": "共 10 空，每空 2 分。题目混合读程序写结果、写出表达式与程序片段填空。",
      "questions": [
        {
          "id": "wc-k1",
          "type": "fill",
          "marks": 2,
          "stem": "写出下列程序的运行结果：____。",
          "blanks": [
            {
              "id": "wc-k1-1",
              "label": "(1)",
              "answer": "20",
              "accept": [
                "20"
              ]
            }
          ],
          "explain": "p 从 a[3] 开始，依次向前访问 a[3]、a[2]、a[1]、a[0]，累加 8+6+4+2=20；p 递减到 a-1 时循环结束。",
          "code": "#include <stdio.h>\nint main(void) {\n    int a[] = {2, 4, 6, 8};\n    int *p = a + 3;\n    int s = 0;\n    while (p >= a) { s += *p; p--; }\n    printf(\"%d\", s);\n    return 0;\n}"
        },
        {
          "id": "wc-k2",
          "type": "fill",
          "marks": 2,
          "stem": "写出下列程序的运行结果：____。",
          "blanks": [
            {
              "id": "wc-k2-1",
              "label": "(2)",
              "answer": "248",
              "accept": [
                "248"
              ]
            }
          ],
          "explain": "静态局部变量 x 只初始化一次；三次调用依次返回 2、4、8，连续输出即 248。",
          "code": "#include <stdio.h>\nint f(void) {\n    static int x = 1;\n    x *= 2;\n    return x;\n}\nint main(void) {\n    int i;\n    for (i = 0; i < 3; i++) printf(\"%d\", f());\n    return 0;\n}"
        },
        {
          "id": "wc-k3",
          "type": "fill",
          "marks": 2,
          "stem": "写出下列程序的运行结果：____。",
          "blanks": [
            {
              "id": "wc-k3-1",
              "label": "(3)",
              "answer": "4",
              "accept": [
                "4"
              ]
            }
          ],
          "explain": "数组中只有 4 是偶数，累加后 s 为 4。",
          "code": "#include <stdio.h>\nint main(void) {\n    int a[] = {3, 1, 4, 1, 5}, i, s = 0;\n    for (i = 0; i < 5; i++)\n        if (a[i] % 2 == 0) s += a[i];\n    printf(\"%d\", s);\n    return 0;\n}"
        },
        {
          "id": "wc-k4",
          "type": "fill",
          "marks": 2,
          "stem": "写出下列程序的运行结果：____。",
          "blanks": [
            {
              "id": "wc-k4-1",
              "label": "(4)",
              "answer": "30",
              "accept": [
                "30"
              ]
            }
          ],
          "explain": "累加 1² + 2² + 3² + 4² = 1 + 4 + 9 + 16 = 30。",
          "code": "#include <stdio.h>\nint main(void) {\n    int i, s = 0;\n    for (i = 1; i <= 4; i++)\n        s += i * i;\n    printf(\"%d\", s);\n    return 0;\n}"
        },
        {
          "id": "wc-k5",
          "type": "fill",
          "marks": 2,
          "stem": "写出下列程序的运行结果：____。",
          "blanks": [
            {
              "id": "wc-k5-1",
              "label": "(5)",
              "answer": "10",
              "accept": [
                "10"
              ]
            }
          ],
          "explain": "逐字符计数直到结束符；`C language` 共 10 个字符。",
          "code": "#include <stdio.h>\nint main(void) {\n    char s[] = \"C language\";\n    int n = 0;\n    while (s[n] != '\\0') n++;\n    printf(\"%d\", n);\n    return 0;\n}"
        },
        {
          "id": "wc-k6",
          "type": "fill",
          "marks": 2,
          "stem": "表达式 `25 % 7 + 25 / 7` 的值是 ____。",
          "blanks": [
            {
              "id": "wc-k6-1",
              "label": "(6)",
              "answer": "7",
              "accept": [
                "7"
              ]
            }
          ],
          "explain": "25 % 7 得 4，25 / 7 得 3，相加为 7。"
        },
        {
          "id": "wc-k7",
          "type": "fill",
          "marks": 2,
          "stem": "写出下列程序的运行结果：____。",
          "blanks": [
            {
              "id": "wc-k7-1",
              "label": "(7)",
              "answer": "3",
              "accept": [
                "3"
              ]
            }
          ],
          "explain": "a[1] 为 4，减 2 得 2，再取 a[2] 得 3。",
          "code": "#include <stdio.h>\nint main(void) {\n    int a[4] = {5, 4, 3, 2};\n    printf(\"%d\", a[a[1] - 2]);\n    return 0;\n}"
        },
        {
          "id": "wc-k8",
          "type": "fill",
          "marks": 2,
          "stem": "写出下列程序的运行结果：____。",
          "blanks": [
            {
              "id": "wc-k8-1",
              "label": "(8)",
              "answer": "2",
              "accept": [
                "2"
              ]
            }
          ],
          "explain": "do-while 先执行、后判断；i 依次变为 4、3、2，最后一次判断 2 > 2 为假，输出 2。",
          "code": "#include <stdio.h>\nint main(void) {\n    int i = 5;\n    do { i--; } while (i > 2);\n    printf(\"%d\", i);\n    return 0;\n}"
        },
        {
          "id": "wc-k9",
          "type": "fill",
          "marks": 2,
          "stem": "写出下列程序的运行结果：____。",
          "blanks": [
            {
              "id": "wc-k9-1",
              "label": "(9)",
              "answer": "5",
              "accept": [
                "5"
              ]
            }
          ],
          "explain": "x > 5 为真，取冒号前的 `x - 5`，输出 5。",
          "code": "#include <stdio.h>\nint main(void) {\n    int x = 10;\n    printf(\"%d\", x > 5 ? x - 5 : x + 5);\n    return 0;\n}"
        },
        {
          "id": "wc-k10",
          "type": "fill",
          "marks": 2,
          "stem": "写出下列程序的运行结果：____。",
          "blanks": [
            {
              "id": "wc-k10-1",
              "label": "(10)",
              "answer": "5,2",
              "accept": [
                "5,2"
              ]
            }
          ],
          "explain": "字符串长度为 5；s[1] 是字符 2，用 `%c` 输出。",
          "code": "#include <stdio.h>\n#include <string.h>\nint main(void) {\n    char s[] = \"C2026\";\n    printf(\"%d,%c\", (int)strlen(s), s[1]);\n    return 0;\n}"
        }
      ]
    },
    {
      "id": "wc4",
      "title": "四、程序填空",
      "marks": 30,
      "desc": "共 5 题，15 空，每空 2 分。填写适当的表达式或语句，使程序实现指定功能。",
      "questions": [
        {
          "id": "wc-f1",
          "type": "fill",
          "marks": 6,
          "stem": "下列函数返回数组 a 中 n（n ≥ 1）个元素的最大值。填第 (11)–(13) 空；每空只写一条表达式或语句。",
          "code": "int find_max(int a[], int n) {\n    int i, max = (11) ;\n    for (i = 1; i < n; i++)\n        if ( (12) ) max = a[i];\n    return (13) ;\n}",
          "blanks": [
            {
              "id": "wc-f1-1",
              "label": "(11)",
              "answer": "a[0]",
              "accept": [
                "a[0]",
                "*a"
              ]
            },
            {
              "id": "wc-f1-2",
              "label": "(12)",
              "answer": "a[i] > max",
              "accept": [
                "a[i] > max",
                "max < a[i]"
              ]
            },
            {
              "id": "wc-f1-3",
              "label": "(13)",
              "answer": "max",
              "accept": [
                "max"
              ]
            }
          ],
          "explain": "最大值初值取第一个元素；循环中若当前元素更大则更新 max；最后返回 max。"
        },
        {
          "id": "wc-f2",
          "type": "fill",
          "marks": 6,
          "stem": "下列函数用指针把字符串 src 复制到 dst，并补上字符串结束符。填第 (14)–(16) 空。",
          "code": "void my_strcpy(char *dst, char *src) {\n    while ( (14) ) {\n        *dst = (15) ;\n        dst++;\n        src++;\n    }\n    (16) = '\\0';\n}",
          "blanks": [
            {
              "id": "wc-f2-1",
              "label": "(14)",
              "answer": "*src != '\\0'",
              "accept": [
                "*src != '\\0'",
                "*src"
              ]
            },
            {
              "id": "wc-f2-2",
              "label": "(15)",
              "answer": "*src",
              "accept": [
                "*src"
              ]
            },
            {
              "id": "wc-f2-3",
              "label": "(16)",
              "answer": "*dst",
              "accept": [
                "*dst"
              ]
            }
          ],
          "explain": "循环直到 src 指向字符串结束符；每次把 *src 赋给 *dst 并同时移动两个指针；循环结束后在 *dst 处补结束符。"
        },
        {
          "id": "wc-f3",
          "type": "fill",
          "marks": 6,
          "stem": "下列函数统计数组 a 中 n 个偶数元素的个数。填第 (17)–(19) 空。",
          "code": "int count_even(int *a, int n) {\n    int i, cnt = (17) ;\n    for (i = 0; i < n; i++)\n        if ( (18) ) cnt++;\n    return (19) ;\n}",
          "blanks": [
            {
              "id": "wc-f3-1",
              "label": "(17)",
              "answer": "0",
              "accept": [
                "0"
              ]
            },
            {
              "id": "wc-f3-2",
              "label": "(18)",
              "answer": "a[i] % 2 == 0",
              "accept": [
                "a[i] % 2 == 0",
                "!(a[i] % 2)"
              ]
            },
            {
              "id": "wc-f3-3",
              "label": "(19)",
              "answer": "cnt",
              "accept": [
                "cnt"
              ]
            }
          ],
          "explain": "计数变量初始化为 0；当前元素为偶数时计数加 1；最后返回计数。"
        },
        {
          "id": "wc-f4",
          "type": "fill",
          "marks": 6,
          "stem": "下列函数删除字符串 s 末尾的空格，假设已包含 `<string.h>`。填第 (20)–(22) 空。",
          "code": "void trim_right(char *s) {\n    int n = (20) ;\n    while (n > 0 && (21) )\n        n--;\n    s[n] = (22) ;\n}",
          "blanks": [
            {
              "id": "wc-f4-1",
              "label": "(20)",
              "answer": "strlen(s)",
              "accept": [
                "strlen(s)"
              ]
            },
            {
              "id": "wc-f4-2",
              "label": "(21)",
              "answer": "s[n - 1] == ' '",
              "accept": [
                "s[n - 1] == ' '"
              ]
            },
            {
              "id": "wc-f4-3",
              "label": "(22)",
              "answer": "'\\0'",
              "accept": [
                "'\\0'",
                "0"
              ]
            }
          ],
          "explain": "从字符串长度开始，末尾是空格就缩短长度；循环结束后在新的末尾补结束符。"
        },
        {
          "id": "wc-f5",
          "type": "fill",
          "marks": 6,
          "stem": "下列函数把 x 插入到升序数组 a 中，数组当前有 *n 个元素，容量足够。填第 (23)–(25) 空。",
          "code": "void insert(int a[], int *n, int x) {\n    int i = *n - 1;\n    while (i >= 0 && (23) ) {\n        a[i + 1] = a[i];\n        i--;\n    }\n    (24) = x;\n    (25) += 1;\n}",
          "blanks": [
            {
              "id": "wc-f5-1",
              "label": "(23)",
              "answer": "a[i] > x",
              "accept": [
                "a[i] > x",
                "x < a[i]"
              ]
            },
            {
              "id": "wc-f5-2",
              "label": "(24)",
              "answer": "a[i + 1]",
              "accept": [
                "a[i + 1]",
                "a[i+1]"
              ]
            },
            {
              "id": "wc-f5-3",
              "label": "(25)",
              "answer": "*n",
              "accept": [
                "*n",
                "(*n)"
              ]
            }
          ],
          "explain": "从后向前把大于 x 的元素右移，直到找到插入位置；在空出的位置写入 x，并让长度加 1。"
        }
      ]
    },
    {
      "id": "wc5",
      "title": "五、画流程图",
      "marks": 20,
      "desc": "共 2 题，每题 10 分。用流程图描述算法，注意输入输出、分支、循环和边界处理。",
      "questions": [
        {
          "id": "wc-d1",
          "type": "flowchart",
          "marks": 10,
          "stem": "给定一个字符串 s，请用流程图描述删除其中所有连续重复字符、只保留一个的算法；要求原地完成并输出处理后的字符串。例如 `aaabbbcc` 处理后为 `abc`。",
          "reference": "算法思想：使用读指针 p 与写指针 q。先保留首字符，令 p 与 q 都指向第二个字符；p 依次扫描原串，若当前字符与已保留的最后一个字符不同，就把它写到写指针处并后移写指针；否则跳过。扫描结束后在写指针处补上字符串结束符。",
          "rubric": [
            "流程体现读、写双指针（4 分）",
            "正确比较并写回不同字符（3 分）",
            "结束符与空串边界处理（3 分）"
          ]
        },
        {
          "id": "wc-d2",
          "type": "flowchart",
          "marks": 10,
          "stem": "输入一个正整数 n（n ≥ 2），用流程图描述判断 n 是否为素数的算法。",
          "reference": "算法思想：令 i 从 2 开始，当 i * i ≤ n 时检查 n % i 是否为 0；若存在因子，n 不是素数，可提前结束；若循环结束仍未发现因子，则 n 是素数。",
          "rubric": [
            "正确处理 n = 2 的边界与试除起点（3 分）",
            "用 i * i ≤ n 控制试除循环（4 分）",
            "发现因子时提前结束并正确输出结论（3 分）"
          ]
        }
      ]
    }
  ]
});
})();
