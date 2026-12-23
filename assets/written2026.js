/* 2026 复习用测试题（1）–（2） */
window.EXAMS.writtenSets.push(...[
  {
    "id": "written2026-1",
    "label": "1",
    "title": "2026 复习用测试题（1）",
    "subtitle": "按 2026 课程题型整理的模拟综合测试题",
    "minutes": 120,
    "total": 100,
    "confidence": "依据《计算机程序设计复习用测试题-2026版》转录，非官方试题",
    "note": "本卷包含单选、填空、阅读程序、程序填空和画流程图；客观题自动判分，流程图题交卷后对照参考流程自评。",
    "rationale": [
      "题目与参考答案来自《计算机程序设计复习用测试题-2026版》第 1 套。"
    ],
    "sections": [
      {
        "id": "w2026-1-1",
        "title": "一、单选题",
        "marks": 20,
        "questions": [
          {
            "id": "w2026-1-s1",
            "type": "single",
            "marks": 2,
            "stem": "与数学公式 `3x^n/(2x-1)` 对应的 C 语言表达式是（ ）。",
            "options": [
              "`3*x^n/(2*x-1)`",
              "`3*x**n/(2*x-1)`",
              "`3*pow(x,n)/(2*x-1)`",
              "`3*pow(n,x)*(2*x-1)`"
            ],
            "answer": 2,
            "explain": "ANSI C 没有幂运算符，计算 x^n 需要用幂运算函数 pow(x,n)"
          },
          {
            "id": "w2026-1-s2",
            "type": "single",
            "marks": 2,
            "stem": "设 a 为整型变量，不能正确表达数学关系 `10<a<15` 的 C 语言表达式为（ ）。",
            "options": [
              "`10<a<15`",
              "`a==11||a==12||a==13||a==14`",
              "`a>10&&a<15`",
              "`!(a<=10)&&!(a>=15)`"
            ],
            "answer": 0,
            "explain": "C 语言中每个操作数只能和一个运算符结合，并且要按优先级从高到低结合，10<a<15 本意想表达的是 a 操作数比 10 大且比 15 小，但在 C 语言中不能写成 10<a<15，因为这样的表达式会首先计算 10<a，得到的结果是逻辑值 0 或 1，之后再用 0 或 1 与 15 比较，显然不合题意，因此应该按 C 的语法先写出两个关系表达式 10<a 或 a>10 以及 a<15 或 15>a，再写成逻辑表达式 a>10&&a<15。B 和 D 的结果与 C 相同。"
          },
          {
            "id": "w2026-1-s3",
            "type": "single",
            "marks": 2,
            "stem": "下列关于 if 语句结构说法错误的是（ ）。\n\n`if(表达式)语句 1;else 语句 2;`",
            "options": [
              "“表达式”可以是任何表达式",
              "当语句 2 为空时，“else 语句 2;”可以省略",
              "语句 1 或语句 2 可以是复合语句，不可以是空语句",
              "else 总是与同一语法层次中离它最近的尚未配对的 if 配对"
            ],
            "answer": 2,
            "explain": "空语句只是什么都不做，并不是错误语句"
          },
          {
            "id": "w2026-1-s4",
            "type": "single",
            "marks": 2,
            "stem": "若已定义 x 和 y 为 `double` 型，`x=1`，则表达式 `y = x + 3/2` 的值是（ ）。",
            "options": [
              "1",
              "2.0",
              "2",
              "2.5"
            ],
            "answer": 1,
            "explain": "3/2 是整数除法，结果是 double (x + 1) = 2.0"
          },
          {
            "id": "w2026-1-s5",
            "type": "single",
            "marks": 2,
            "stem": "若 `int a[]={1,2,3,4,5,6,7,8,9,10},*p=a;`，则值为 3 的表达式是（ ）。",
            "options": [
              "`p+=2, *p++`",
              "`p+=2, *++p`",
              "`p+=3, *p++`",
              "`p+=2, ++*p`"
            ],
            "answer": 0,
            "explain": "逗号表达式虽然只要右边的值，但先算左边的表达式，p+=2 相当于移到了 a[2]，*p 的值已经是 3 了，只能用后缀++"
          },
          {
            "id": "w2026-1-s6",
            "type": "single",
            "marks": 2,
            "stem": "设 `int(*ptr)[10];` 其中的 ptr 是（ ）。",
            "options": [
              "10 个指向整型变量的指针",
              "指向 10 个整型变量的函数指针",
              "一个指向具有 10 个元素的一维数组的指针",
              "具有 10 个指针元素的整型数组"
            ],
            "answer": 2,
            "explain": "由于有()，*优先与 ptr 结合，ptr 是指针，指向有 10 个元素的数组"
          },
          {
            "id": "w2026-1-s7",
            "type": "single",
            "marks": 2,
            "stem": "设有定义：`double x;` 则以下正确的输入语句是（ ）。",
            "options": [
              "`scanf(\"%f\", x)`",
              "`scanf(\"%lf\", &x)`",
              "`scanf(\"%lf\", x)`",
              "`scanf(\"%lf\", %x)`"
            ],
            "answer": 1,
            "explain": "double 型数据输入用 %lf"
          },
          {
            "id": "w2026-1-s8",
            "type": "single",
            "marks": 2,
            "stem": "字符串常数“xiaoli”在内存占用的字节数是（ ）。",
            "options": [
              "6",
              "7",
              "8",
              "32"
            ],
            "answer": 1,
            "explain": "字符串的结尾‘\\0’也占一个字节"
          },
          {
            "id": "w2026-1-s9",
            "type": "single",
            "marks": 2,
            "stem": "C 程序由函数组成，关于 C 语言函数的说法错误的是（ ）。",
            "options": [
              "除整型函数外，其他类型函数必须在定义时给以类型说明",
              "函数原型说明语句必须给出函数类型的说明",
              "函数不仅可以递归调用，也可以递归定义",
              "函数类型决定返回值的类型"
            ],
            "answer": 2,
            "explain": "A.函数返回值为整型时，定义时允许缺省，但声明时必须写；比如：对于函数 f 的定义 f(int x) {return x;}，声明必须要写 int f(int x); 递归定义是指在一个函数里面再定义自己，这是 C 不允许的"
          },
          {
            "id": "w2026-1-s10",
            "type": "single",
            "marks": 2,
            "stem": "以下调用 `scanf` 函数给变量 `a` 输入数值的方法是错误的，其原因是（ ）。\n\n`int main() {\n    int a, *p, *q, b; p = &a;\n    printf(\"input a:\");\n    scanf(\"%d\", *p);\n    ......\n}`",
            "options": [
              "`*p` 表示的是指针变量 p 的地址",
              "`*p` 表示的是变量 a 的值，而不是变量 a 的地址",
              "`*p` 表示的是指针变量 p 的值",
              "`*p` 只能用来说明 p 是一个指针变量"
            ],
            "answer": 1,
            "explain": "p 指向 a 的地址，*p 是取这个地址里的内容"
          }
        ]
      },
      {
        "id": "w2026-1-2",
        "title": "二、填空题",
        "marks": 20,
        "questions": [
          {
            "id": "w2026-1-f1",
            "type": "fill",
            "marks": 4,
            "stem": "变量存储类别，从作用域角度分有____变量和____变量。",
            "blanks": [
              {
                "id": "w2026-1-f1-1",
                "label": "(1)",
                "answer": "全局",
                "accept": [
                  "全局"
                ]
              },
              {
                "id": "w2026-1-f1-2",
                "label": "(2)",
                "answer": "局部",
                "accept": [
                  "局部"
                ]
              }
            ],
            "explain": ""
          },
          {
            "id": "w2026-1-f2",
            "type": "fill",
            "marks": 2,
            "stem": "设整型变量 x，y，z 均为 5，执行 `x-=y-z` 后，x=____。",
            "blanks": [
              {
                "id": "w2026-1-f2-1",
                "label": "(1)",
                "answer": "5",
                "accept": [
                  "5"
                ]
              }
            ],
            "explain": ""
          },
          {
            "id": "w2026-1-f3",
            "type": "fill",
            "marks": 4,
            "stem": "设 m，n，a，b，c，d 均为 0，执行 `(m = a == b) || (n = c == d)` 后，m，n 的值分别为____，____。",
            "blanks": [
              {
                "id": "w2026-1-f3-1",
                "label": "(1)",
                "answer": "1",
                "accept": [
                  "1"
                ]
              },
              {
                "id": "w2026-1-f3-2",
                "label": "(2)",
                "answer": "0",
                "accept": [
                  "0"
                ]
              }
            ],
            "explain": ""
          },
          {
            "id": "w2026-1-f4",
            "type": "fill",
            "marks": 2,
            "stem": "若有定义：`int a=1, b=2;` 执行 `printf(\"%d\\n\", (a = ++b, a + 5, a/5));` 的结果为____。",
            "blanks": [
              {
                "id": "w2026-1-f4-1",
                "label": "(1)",
                "answer": "0",
                "accept": [
                  "0"
                ]
              }
            ],
            "explain": ""
          },
          {
            "id": "w2026-1-f5",
            "type": "fill",
            "marks": 2,
            "stem": "设 ch 是 `char` 型变量，其值为 `'A'`，则执行语句 `ch = (ch >= 'A' && ch <= 'Z') ? (ch + 32) : ch;` 后，ch 的值为____。",
            "blanks": [
              {
                "id": "w2026-1-f5-1",
                "label": "(1)",
                "answer": "'a' 或 97",
                "accept": [
                  "'a'",
                  "97",
                  "a",
                  "'a' 或 97"
                ]
              }
            ],
            "explain": ""
          },
          {
            "id": "w2026-1-f6",
            "type": "fill",
            "marks": 2,
            "stem": "若有定义：`int x=3,y=5;` 执行 `printf(\"%d\\n\", (x >= y >= 2) ? 1 : 0);` 的结果为____。",
            "blanks": [
              {
                "id": "w2026-1-f6-1",
                "label": "(1)",
                "answer": "0",
                "accept": [
                  "0"
                ]
              }
            ],
            "explain": ""
          },
          {
            "id": "w2026-1-f7",
            "type": "fill",
            "marks": 2,
            "stem": "若定义 i，j 为 `int` 型，则以下程序段中内循环体的执行次数为____。\n\n`for (i = 5; i; i--) {\n    for (j = 0; j < 4; j++) { ... }\n}`",
            "blanks": [
              {
                "id": "w2026-1-f7-1",
                "label": "(1)",
                "answer": "20",
                "accept": [
                  "20"
                ]
              }
            ],
            "explain": ""
          },
          {
            "id": "w2026-1-f8",
            "type": "fill",
            "marks": 2,
            "stem": "设有定义语句\n\n`struct {\n    int x;\n    int y;\n} d[2] = {{1, 3}, {2, 7}};`\n\n则 `printf(\"%d\\n\", d[0].y / d[0].x * d[1].x)` 的输出是____。",
            "blanks": [
              {
                "id": "w2026-1-f8-1",
                "label": "(1)",
                "answer": "6",
                "accept": [
                  "6"
                ]
              }
            ],
            "explain": ""
          }
        ]
      },
      {
        "id": "w2026-1-3",
        "title": "三、阅读程序后写出运行结果",
        "marks": 24,
        "questions": [
          {
            "id": "w2026-1-r1",
            "type": "read",
            "marks": 4,
            "stem": "写出下列程序的运行结果。",
            "code": "int main() {\n    int a, b;\n    for (a = b = 1; a <= 100; a = a + 1) {\n        if (b >= 10) {\n            printf(\"%d\\n\", b);\n            break;\n        }\n        if (b % 3 == 1) {\n            printf(\"%d\\n\", b = b + 3);\n            continue;\n        }\n    }\n    printf(\"%d\\n\", a);\n}",
            "answer": "4\n7\n10\n10\n4",
            "accept": [
              "4\n7\n10\n10\n4"
            ],
            "explain": ""
          },
          {
            "id": "w2026-1-r2",
            "type": "read",
            "marks": 4,
            "stem": "写出下列程序的运行结果。",
            "code": "int main() {\n    int i = 0, j, n = 7788, base = 8, num[20];\n    do {\n        i++;\n        num[i] = n % base;\n        n = n / base;\n    } while (n != 0);\n    for (j = i; j >= 1; j--) {\n        printf(\"%d\", num[j]);\n    }\n}",
            "answer": "17154",
            "accept": [
              "17154"
            ],
            "explain": ""
          },
          {
            "id": "w2026-1-r3",
            "type": "read",
            "marks": 4,
            "stem": "写出下列程序的运行结果。",
            "code": "int n = 2;\nint fun(int n) {\n    int a = 1;\n    static int m = 5;\n    m = n + m + a;\n    printf(\"%d,%d\\n\", n, a);\n    return (m);\n}\nint main() {\n    int a = 1;\n    printf(\"%d\\n\", fun(n + fun(a)));\n}",
            "answer": "1,1\n9,1\n17",
            "accept": [
              "1,1\n9,1\n17"
            ],
            "explain": ""
          },
          {
            "id": "w2026-1-r4",
            "type": "read",
            "marks": 4,
            "stem": "写出下列程序的运行结果。",
            "code": "int main() {\n    int k = 1;\n    char c = 'A';\n    do {\n        switch (++c) {\n        case 'A': k++; printf(\"%d\\n\", k); break;\n        case 'B': k--; printf(\"%d\\n\", k);\n        case 'C': k += 2; printf(\"%d\\n\", k); break;\n        case 'D': k % 2; printf(\"%d\\n\", k); break;\n        case 'E': k = k * 2; printf(\"%d\\n\", k); break;\n        default: k = k / 3; printf(\"%d\\n\", k);\n        }\n    } while (c < 'E');\n}",
            "answer": "0\n2\n4\n4\n8",
            "accept": [
              "0\n2\n4\n4\n8"
            ],
            "explain": ""
          },
          {
            "id": "w2026-1-r5",
            "type": "read",
            "marks": 4,
            "stem": "写出下列程序的运行结果。",
            "code": "void write_it(char *s) {\n    printf(\"%s\\n\", s);\n    if (*s != 'a') {\n        write_it(s + 1);\n    }\n    putchar(*s);\n}\nint main() {\n    char str[40] = \"image\";\n    write_it(str);\n}",
            "answer": "image\nmage\nage\nami",
            "accept": [
              "image\nmage\nage\nami"
            ],
            "explain": ""
          },
          {
            "id": "w2026-1-r6",
            "type": "read",
            "marks": 4,
            "stem": "写出下列程序的运行结果。",
            "code": "int main(){\n    int a[2][3] = {{1, 2, 3}, {4, 5, 6}};\n    int b[3][2] = {{3, 2}, {2, 0}, {1, 4}};\n    int i, j, k, sum = 0, c[2][3];\n    for (i = 0; i < 2; i++) {\n        for (j = 0; j < 2; j++) {\n            for (c[i][j] = k = 0; k < 3; k++) {\n                c[i][j] += a[i][k] * b[k][j];\n            }\n        }\n    }\n    for (i = 0; i < 2; i++) {\n        for (j = 0; j < 2; j++) {\n            printf(\"%d,\", c[i][j]);\n            if (i == j || i + j == 1) {\n                sum += c[i][j];\n            }\n        }\n        printf(\"\\n\");\n    }\n    printf(\"%d\\n\", sum);\n}",
            "answer": "10,14,\n28,32,\n84",
            "accept": [
              "10,14,\n28,32,\n84"
            ],
            "explain": ""
          }
        ]
      },
      {
        "id": "w2026-1-4",
        "title": "四、程序填空题",
        "marks": 20,
        "questions": [
          {
            "id": "w2026-1-pf1",
            "type": "fill",
            "marks": 12,
            "stem": "下面程序的功能是通过调用函数 f 计算代数多项式当 a=1.7 时的值。\n\n代数多项式为：1.1+2.2*a+3.3*a*a+4.4*a*a*a+5.5*a*a*a*a，根据程序功能填空。",
            "code": "double f(double x, (1)) {\n    double y = a[0], t = 1;\n    int i;\n    for (i = 0; i < n - 1; i++) {\n        t = (2);\n        y = y + a[i + 1] * t;\n    }\n    return ((3));\n}\nint main() {\n    double b[5] = {1.1, 2.2, 3.3, 4.4, 5.5};\n    printf(\"%lf\\n\", f(1.7, b, 5));\n}",
            "blanks": [
              {
                "id": "w2026-1-pf1-1",
                "label": "(1)",
                "answer": "double a[], int n 或 double a[5], int n 或 double *a, int n",
                "accept": [
                  "double a[], int n",
                  "double a[5], int n",
                  "double *a, int n",
                  "double a[],int n",
                  "double a[5],int n",
                  "double *a,int n"
                ]
              },
              {
                "id": "w2026-1-pf1-2",
                "label": "(2)",
                "answer": "t*x",
                "accept": [
                  "t*x",
                  "t * x"
                ]
              },
              {
                "id": "w2026-1-pf1-3",
                "label": "(3)",
                "answer": "y",
                "accept": [
                  "y"
                ]
              }
            ],
            "explain": ""
          },
          {
            "id": "w2026-1-pf2",
            "type": "fill",
            "marks": 8,
            "stem": "函数 YangHui 的功能把杨辉三角形的数据赋给二维数组的下半三角，形式如框内所示，其构成规律是：\n（1）第 0 列元素和主对角线均为 1。\n（2）其余元素为其左上方和正上方元素之和。\n（3）数据的个数每行递增 1。\n请将程序补充完整。",
            "code": "#define N 6\nvoid YangHui(int x[N][N]) {\n    int i, j;\n    x[0][0] = 1;\n    for (i = 0; i < N; i++) {\n        x[i][0] = (4) = 1;\n        for (j = 1; j < i; j++) {\n            x[i][j] = (5);\n        }\n    }\n}",
            "blanks": [
              {
                "id": "w2026-1-pf2-1",
                "label": "(4)",
                "answer": "x[i][i]",
                "accept": [
                  "x[i][i]"
                ]
              },
              {
                "id": "w2026-1-pf2-2",
                "label": "(5)",
                "answer": "x[i-1][j]+x[i-1][j-1]",
                "accept": [
                  "x[i-1][j]+x[i-1][j-1]",
                  "x[i-1][j] + x[i-1][j-1]",
                  "x[i - 1][j] + x[i - 1][j - 1]"
                ]
              }
            ],
            "explain": ""
          }
        ]
      },
      {
        "id": "w2026-1-5",
        "title": "五、画流程图题",
        "marks": 16,
        "questions": [
          {
            "id": "w2026-1-ft1",
            "type": "flowchart",
            "marks": 16,
            "stem": "有移位编码算法函数，对一个无符号整数的各位数字按如下规则进行编码：0 编码为 1，1 编码为 2，…，8 编码为 9，9 编码为 0，如果最高位为 9 则保持其不变，编码后的数据作为返回值。请用流程图描述以上算法。",
            "reference": "参考答案只给出大致流程（原答案注明“此处仅给出大致流程，答题时要画出具体的编码过程”），各节点及分支如下：\n（1）开始，将待编码的无符号整数赋值给 num；\n（2）判断 num != 0：若不成立（N），转到“返回编码后的数据”，再结束；若成立（Y），继续下一步；\n（3）获取 num 的最低位数值；\n（4）判断“此位是否为最高位且数字为 9”：若成立（Y），转到“重组编码后的数据”，然后“返回编码后的数据”并结束；若不成立（N），先“按编码规则编码”（0→1、1→2、…、8→9、9→0），再“重组编码后的数据”，然后令 num 的值变为 num/10，并返回第（2）步继续循环；\n（5）结束。\n说明：参考答案流程图中该判断框印作“此位是否位最高位且数字为0”，与题干“如果最高位为 9 则保持其不变”矛盾（最高位不可能是 0），应为“数字为 9”的排印笔误，此处按题干记为 9；此外图中“按编码规则编码”“重组编码后的数据”均未展开为具体的取位、编码和重组表达式。",
            "referenceImageNote": "参考答案见 PDF 第 26 页“综合测试（1）参考答案”下半部的“五、画流程图题（此处仅给出大致流程，答题时要画出具体的编码过程）”，流程图紧接在该标题下方，为一张自上而下、含循环回边的单列流程图，顶部是“开始”，底部是“结束”。",
            "explain": ""
          }
        ]
      }
    ]
  },
  {
    "id": "written2026-2",
    "label": "2",
    "title": "2026 复习用测试题（2）",
    "subtitle": "按 2026 课程题型整理的模拟综合测试题",
    "minutes": 120,
    "total": 100,
    "confidence": "依据《计算机程序设计复习用测试题-2026版》转录，非官方试题",
    "note": "本卷包含单选、填空、阅读程序和流程图；客观题自动判分，流程图题交卷后对照参考流程自评。",
    "rationale": [
      "题目与参考答案来自《计算机程序设计复习用测试题-2026版》第 2 套。"
    ],
    "sections": [
      {
        "id": "w2026-2-1",
        "title": "一、单选题",
        "marks": 18,
        "questions": [
          {
            "id": "w2026-2-s1",
            "type": "single",
            "marks": 3,
            "stem": "已知字母 A 的 ASCII 码为十进制数 65，且 c2 为字符型，则执行以下语句 `c2 = 'A' + '6' - '3';` 后，c2 中的值为（ ）。",
            "options": [
              "D",
              "68",
              "不确定",
              "`'C'`"
            ],
            "answer": 1,
            "explain": ""
          },
          {
            "id": "w2026-2-s2",
            "type": "single",
            "marks": 3,
            "stem": "设已有定义：`char a[5], *p = a;` 则下面的选项中正确的赋值语句是（ ）。",
            "options": [
              "`p = \"abcd\";`",
              "`a = \"abcd\";`",
              "`*p = \"abcd\";`",
              "`*a = \"abcd\";`"
            ],
            "answer": 0,
            "explain": ""
          },
          {
            "id": "w2026-2-s3",
            "type": "single",
            "marks": 3,
            "stem": "以下错误的描述是（ ）。",
            "options": [
              "`break` 语句不能用于循环语句和 `switch` 语句外的任何其他语句",
              "在 `switch` 语句中使用 `break` 和 `continue` 语句的作用相同",
              "在循环语句中使用 `continue` 语句是为了结束本次循环",
              "在循环语句中使用 `break` 语句是为了使流程跳出循环体，提前结束循环。"
            ],
            "answer": 1,
            "explain": ""
          },
          {
            "id": "w2026-2-s4",
            "type": "single",
            "marks": 3,
            "stem": "设有定义：`double x;` 则以下正确的输入语句是（ ）。",
            "options": [
              "`scanf(\"%f\", x);`",
              "`scanf(\"%f\", &x);`",
              "`scanf(\"%lf\", &x);`",
              "`scanf(\"%lf\", x);`"
            ],
            "answer": 2,
            "explain": ""
          },
          {
            "id": "w2026-2-s5",
            "type": "single",
            "marks": 3,
            "stem": "以下对于运算符优先顺序的描述中正确的是（ ）。",
            "options": [
              "关系运算符<算术运算符<赋值运算符<逻辑与运算符",
              "逻辑与运算符<关系运算符<算术运算符<赋值运算符",
              "赋值运算符<逻辑与运算符<关系运算符<算术运算符",
              "算术运算符<关系运算符<赋值运算符<逻辑与运算符"
            ],
            "answer": 2,
            "explain": ""
          },
          {
            "id": "w2026-2-s6",
            "type": "single",
            "marks": 3,
            "stem": "C 程序由函数组成，关于 C 语言函数的说法错误的是（ ）。",
            "options": [
              "除整型函数外，其他类型函数必须在定义时给以类型说明。",
              "函数原型说明语句必须给出函数类型的说明。",
              "函数类型决定返回值的类型。",
              "函数不仅可以递归定义，而且除 `main` 函数外都可以递归调用。"
            ],
            "answer": 3,
            "explain": ""
          }
        ]
      },
      {
        "id": "w2026-2-2",
        "title": "二、填空题",
        "marks": 27,
        "questions": [
          {
            "id": "w2026-2-f1",
            "type": "fill",
            "marks": 3,
            "stem": "设已有 `double T, t;` 说明，试将等式 T = 4t²/(t + 2) - 20 写成一条 C 语句____。",
            "blanks": [
              {
                "id": "w2026-2-f1-1",
                "label": "(1)",
                "answer": "T = 4 * t * t / (t + 2) - 20",
                "accept": [
                  "T = 4 * t * t / (t + 2) - 20",
                  "T=4*t*t/(t+2)-20",
                  "T = 4 * pow(t, 2) / (t + 2) - 20",
                  "T=4*pow(t,2)/(t+2)-20"
                ]
              }
            ],
            "explain": "参考答案：`T = 4 * t * t / (t + 2) - 20` 或 `T = 4 * pow(t, 2) / (t + 2) - 20`。"
          },
          {
            "id": "w2026-2-f2",
            "type": "fill",
            "marks": 3,
            "stem": "表达式 `1 && 30 % 10 >= 0 && 30 % 10 <= 3` 的值为：____。",
            "blanks": [
              {
                "id": "w2026-2-f2-1",
                "label": "(1)",
                "answer": "1",
                "accept": [
                  "1"
                ]
              }
            ],
            "explain": ""
          },
          {
            "id": "w2026-2-f3",
            "type": "fill",
            "marks": 3,
            "stem": "设已有 `int x = 3, y = 4;` 说明，表达式 `(x = ++y, x + 5, x / 5)` 的值为：____。",
            "blanks": [
              {
                "id": "w2026-2-f3-1",
                "label": "(1)",
                "answer": "1",
                "accept": [
                  "1"
                ]
              }
            ],
            "explain": ""
          },
          {
            "id": "w2026-2-f4",
            "type": "fill",
            "marks": 9,
            "stem": "设已有 `int j = 5, k = 2, n, m, p;` 说明，执行以下三条语句后 n, m 和 p 的值是什么？\n\n`n = j - ++k; m = j-- + k--; p = k + j;`\n\n解：n 的值是____，m 的值是____，p 的值是____。",
            "blanks": [
              {
                "id": "w2026-2-f4-1",
                "label": "(1)",
                "answer": "2",
                "accept": [
                  "2"
                ]
              },
              {
                "id": "w2026-2-f4-2",
                "label": "(2)",
                "answer": "8",
                "accept": [
                  "8"
                ]
              },
              {
                "id": "w2026-2-f4-3",
                "label": "(3)",
                "answer": "6",
                "accept": [
                  "6"
                ]
              }
            ],
            "explain": ""
          },
          {
            "id": "w2026-2-f5",
            "type": "fill",
            "marks": 9,
            "stem": "设已有 `int x = 3, y = 5, z = 2;` 说明，执行以下三条语句后 x, y 和 z 的值是什么？\n\n`x *= y + z; y /= 2 * z + 1; z += x;`\n\n解：x 的值是____，y 的值是____，z 的值是____。",
            "blanks": [
              {
                "id": "w2026-2-f5-1",
                "label": "(1)",
                "answer": "21",
                "accept": [
                  "21"
                ]
              },
              {
                "id": "w2026-2-f5-2",
                "label": "(2)",
                "answer": "1",
                "accept": [
                  "1"
                ]
              },
              {
                "id": "w2026-2-f5-3",
                "label": "(3)",
                "answer": "23",
                "accept": [
                  "23"
                ]
              }
            ],
            "explain": ""
          }
        ]
      },
      {
        "id": "w2026-2-3",
        "title": "三、阅读程序后写出运行结果",
        "marks": 25,
        "questions": [
          {
            "id": "w2026-2-r1",
            "type": "read",
            "marks": 5,
            "stem": "写出下列程序的运行结果。",
            "code": "int main() {\n    int i = 1, x = 1;\n    while (++i <= 20) {\n        if (x > 6) break;\n        else if (x % 2 == 1) {\n            x += 5;\n            printf(\"i=%d,x=%d\\n\", i, x);\n            continue;\n        }\n        x -= i;\n        printf(\"i=%d,x=%d\\n\", i, x);\n    }\n}",
            "answer": "i=2,x=6\ni=3,x=3\ni=4,x=8",
            "accept": [
              "i=2,x=6\ni=3,x=3\ni=4,x=8"
            ],
            "explain": ""
          },
          {
            "id": "w2026-2-r2",
            "type": "read",
            "marks": 5,
            "stem": "写出下列程序的运行结果。",
            "code": "void udf_sort(int array[], int n) {\n    int i, j, k, temp;\n    for (i = 0; i < n - 1; i++) {\n        k = i;\n        for (j = i + 1; j < n; j++) {\n            if (array[j] < array[k]) {\n                k = j;\n            }\n        }\n        if (k != i) {\n            temp = array[k]; array[k] = array[i]; array[i] = temp;\n        }\n        for (j = 0; j < n; j++) {\n            printf(\"%d%c\", array[j], (j + 1) % 5 ? ' ' : '\\n');\n        }\n    }\n}\nint main() {\n    int i;\n    int a[5] = {2, 5, 3, 1, 4};\n    udf_sort(a, 5);\n    for (i = 0; i < 5; i++) {\n        printf(\"%d%c\", a[i], (i + 1) % 5 ? ' ' : '\\n');\n    }\n}",
            "answer": "1 5 3 2 4\n1 2 3 5 4\n1 2 3 5 4\n1 2 3 4 5\n1 2 3 4 5",
            "accept": [
              "1 5 3 2 4\n1 2 3 5 4\n1 2 3 5 4\n1 2 3 4 5\n1 2 3 4 5"
            ],
            "explain": ""
          },
          {
            "id": "w2026-2-r3",
            "type": "read",
            "marks": 5,
            "stem": "写出下列程序的运行结果。",
            "code": "int multiply(int m, int n) {\n    int ans;\n    if (n == 1) {\n        ans = m;\n    } else {\n        ans = m + multiply(m, n - 1);\n    }\n    printf(\"%d\\n\", ans);\n    return ans;\n}\nint main() {\n    printf(\"%d\\n\", multiply(6, 3));\n}",
            "answer": "6\n12\n18\n18",
            "accept": [
              "6\n12\n18\n18"
            ],
            "explain": ""
          },
          {
            "id": "w2026-2-r4",
            "type": "read",
            "marks": 5,
            "stem": "写出下列程序的运行结果。",
            "code": "void change(int *s[], int n) {\n    int i, j, t;\n    for (i = 0; i < 4; i++) {\n        for (j = i; j < 4; j++) {\n            t = *(s[j] + i);\n            *(s[j] + i) = *(s[i] + j);\n            *(s[i] + j) = t;\n        }\n    }\n}\nint main() {\n    int a[4][4] = {{1, 2, 3, 4}, {12, 13, 14, 5},\n                    {11, 16, 15, 6}, {10, 9, 8, 7}};\n    int i, j, *p[4];\n    for (i = 0; i < 4; i++) {\n        p[i] = a[i];\n    }\n    change(p, 4);\n    for (i = 0; i < 4; i++) {\n        for (j = 0; j < 4; j++) {\n            printf(\"%2d%c\", *(p[i] + j), j < 3 ? ' ' : '\\n');\n        }\n    }\n}",
            "answer": "1 12 11 10\n2 13 16 9\n3 14 15 8\n4 5 6 7",
            "accept": [
              "1 12 11 10\n2 13 16 9\n3 14 15 8\n4 5 6 7",
              " 1 12 11 10\n 2 13 16  9\n 3 14 15  8\n 4  5  6  7"
            ],
            "explain": ""
          },
          {
            "id": "w2026-2-r5",
            "type": "read",
            "marks": 5,
            "stem": "写出下列程序的运行结果。",
            "code": "void silly1(int x) {\n    int y;\n    y = x + 2;\n    x = x * 2;\n}\nvoid silly2(int *x) {\n    int y;\n    y = *x + 2;\n    *x = 2 * *x;\n}\nint main()\n{\n    int x = 10, y = 11;\n    silly1(x); printf(\"x=%d\\n\", x);\n    silly1(y); printf(\"y=%d\\n\", y);\n    silly2(&x); printf(\"x=%d\\n\", x);\n    silly2(&y); printf(\"y=%d\\n\", y);\n}",
            "answer": "x=10\ny=11\nx=20\ny=22",
            "accept": [
              "x=10\ny=11\nx=20\ny=22"
            ],
            "explain": ""
          }
        ]
      },
      {
        "id": "w2026-2-4",
        "title": "四、画流程图题",
        "marks": 30,
        "questions": [
          {
            "id": "w2026-2-ft1",
            "type": "flowchart",
            "marks": 30,
            "stem": "使用结构体数组 st[N] 存储学生的学号、姓名和成绩，编写“成绩录入程序”。该程序的总体流程如下图所示（图中流程：开始 → 显示菜单 → 选择菜单；选择 1 进入“输入成绩”模块，选择 2 进入“修改成绩”模块，选择 0 则“存入文件”后结束；执行完“输入成绩”或“修改成绩”模块后，流程都返回“显示菜单”之前，再次显示菜单供下一次选择）。该程序包含“输入成绩”和“修改成绩”两个模块，模块的功能描述如下：\n1）输入成绩：循环 N 次，向结构体数组 st 中输入 N 个学生的学号、姓名和成绩。\n2）修改成绩：输入一个学号，在数组 st 中查找该学号，如果在 st[i] 中找到该学号，则输入成绩并修改 st[i] 中的成绩，然后结束当前模块；如果没有在数组中找到该学号，则提示查询失败，然后结束当前模块。\n请分别绘制上述两个模块的流程图。",
            "reference": "参考答案给出“输入成绩”“修改成绩”两个模块的流程图，均为自上而下的流程图，含循环回边：\n（一）输入成绩模块：开始 → i=0 → 判断 i<N?；若成立（Y），输入该学生的学号、姓名、成绩，然后执行 i←i+1，再返回判断 i<N?（回到 i=0 之后、同一个判断框的入口，构成 i 从 0 到 N-1 的 N 次循环）；若不成立（N），结束模块。\n（二）修改成绩模块：开始 → 输入学号 → i=0 → 判断 i<N?；若成立（Y），判断“与 st[i] 的学号相同？”——相同（Y）则输入成绩并修改 st[i] 的成绩，然后结束模块；不相同（N）则执行 i++，返回判断 i<N? 继续循环查找；若 i<N? 不成立（N），则判断 i==N?，为 Y 时提示查询失败，然后结束模块（原图未画出 i==N? 的 N 分支）。",
            "referenceImageNote": "参考答案在 PDF 第27页；题干给定总流程图在第9页。第27页答案位于“综合测试（2）参考答案”下半部“四、画流程图题”标题下方，左为“输入成绩模块”、右为“修改成绩模块”两张流程图；第9页题干的总流程图位于题干文字下方，包含开始、显示菜单、选择菜单及 1/2/0 三个分支。",
            "explain": ""
          }
        ]
      }
    ]
  }
]);
