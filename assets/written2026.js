/* 2026 复习用测试题（D）–（G） */
window.EXAMS.writtenSets.push(...[
  {
    "id": "written2026-1",
    "label": "D",
    "title": "2026 复习用测试题（D）",
    "subtitle": "按 2026 课程题型整理的模拟综合测试题",
    "minutes": 120,
    "total": 100,
    "confidence": "依据《计算机程序设计复习用测试题-2026版》转录，非官方试题",
    "note": "本卷包含单选、填空、阅读程序、程序填空和画流程图；选择题、填空题、程序填空题和阅读程序题自动判分，画流程图题交卷后对照参考答案自评。",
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
            "stem": "以下调用 `scanf` 函数给变量 `a` 输入数值的方法是错误的，其原因是（ ）。",
            "options": [
              "`*p` 表示的是指针变量 p 的地址",
              "`*p` 表示的是变量 a 的值，而不是变量 a 的地址",
              "`*p` 表示的是指针变量 p 的值",
              "`*p` 只能用来说明 p 是一个指针变量"
            ],
            "answer": 1,
            "explain": "p 指向 a 的地址，*p 是取这个地址里的内容",
            "code": "int main() {\n    int a, *p, *q, b; p = &a;\n    printf(\"input a:\");\n    scanf(\"%d\", *p);\n    ......\n}"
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
            "anyOrder": true,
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
            "stem": "若定义 i，j 为 `int` 型，则以下程序段中内循环体的执行次数为____。",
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
            "explain": "",
            "code": "for (i = 5; i; i--) {\n    for (j = 0; j < 4; j++) { ... }\n}"
          },
          {
            "id": "w2026-1-f8",
            "type": "fill",
            "marks": 2,
            "stem": "设有定义语句",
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
            "explain": "",
            "code": "struct {\n    int x;\n    int y;\n} d[2] = {{1, 3}, {2, 7}};",
            "stemAfter": "则 `printf(\"%d\\n\", d[0].y / d[0].x * d[1].x)` 的输出是____。"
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
            "referenceImages": [
              "assets/flow-refs/w2026-1-ft1.svg"
            ],
            "referenceImageNote": "参考答案见 PDF 第 26 页“综合测试（1）参考答案”下半部的“五、画流程图题（此处仅给出大致流程，答题时要画出具体的编码过程）”，流程图紧接在该标题下方，为一张自上而下、含循环回边的单列流程图，顶部是“开始”，底部是“结束”。",
            "explain": ""
          }
        ]
      }
    ]
  },
  {
    "id": "written2026-2",
    "label": "E",
    "title": "2026 复习用测试题（E）",
    "subtitle": "按 2026 课程题型整理的模拟综合测试题",
    "minutes": 120,
    "total": 100,
    "confidence": "依据《计算机程序设计复习用测试题-2026版》转录，非官方试题",
    "note": "本卷包含单选、填空、阅读程序和流程图；选择题、填空题和阅读程序题自动判分，画流程图题交卷后对照参考答案自评。",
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
  },
  {
    "id": "written2026-3",
    "label": "F",
    "title": "2026 复习用测试题（F）",
    "subtitle": "按 2026 课程题型整理的模拟综合测试题",
    "minutes": 120,
    "total": 100,
    "confidence": "依据《计算机程序设计复习用测试题-2026版》转录，非官方试题",
    "note": "本卷包含单选、不定项选择、填空、程序填空和画流程图；选择题、填空题和程序填空题自动判分，画流程图题交卷后对照参考答案自评。",
    "rationale": [
      "题目与参考答案来自《计算机程序设计复习用测试题-2026版》第 3 套。"
    ],
    "sections": [
      {
        "id": "w2026-3-1",
        "title": "一、单选题",
        "marks": 24,
        "questions": [
          {
            "id": "w2026-3-s1",
            "type": "single",
            "marks": 1,
            "stem": "以下选项中，正确的标识符是（ ）。",
            "options": [
              "`long`",
              "`_SUM`",
              "`f(x)`",
              "`2x`"
            ],
            "answer": 1,
            "explain": ""
          },
          {
            "id": "w2026-3-s2",
            "type": "single",
            "marks": 1,
            "stem": "若变量 `c` 为 `char` 类型，能正确判断出 `c` 为小写字母的表达式是（ ）。",
            "options": [
              "`'a'<=c<='z'`",
              "`(c>='a')||(c<='z')`",
              "`('a'<=c)and('z'>=c)`",
              "`(c>='a')&&(c<='z')`"
            ],
            "answer": 3,
            "explain": ""
          },
          {
            "id": "w2026-3-s3",
            "type": "single",
            "marks": 1,
            "stem": "若有定义：`char str[]=\"ABCDEF\";`，则 `sizeof(str)` 的值为（ ）。",
            "options": [
              "4",
              "5",
              "6",
              "7"
            ],
            "answer": 3,
            "explain": ""
          },
          {
            "id": "w2026-3-s4",
            "type": "single",
            "marks": 1,
            "stem": "若球体半径定义为：`double r;`，则求该球体体积的正确表达式为（ ）。",
            "options": [
              "`4/3.0*3.14159*(r^3)`",
              "`4*3.14159*r*r*r/3`",
              "`4/3*3.14159*pow(r,3)`",
              "`4/3*3.14159*r*r*r`"
            ],
            "answer": 1,
            "explain": ""
          },
          {
            "id": "w2026-3-s5",
            "type": "single",
            "marks": 1,
            "stem": "若有定义：`int a=3, b=2, c=1, z;`，则表达式 `z=a>b>c` 的值为（ ）。",
            "options": [
              "0",
              "1",
              "2",
              "3"
            ],
            "answer": 0,
            "explain": ""
          },
          {
            "id": "w2026-3-s6",
            "type": "single",
            "marks": 1,
            "stem": "下列关于 `return` 语句的表述中（ ）是正确的。",
            "options": [
              "在函数体内 `return` 语句至少要出现 1 次",
              "在函数体内 `return` 语句只能出现 1 次",
              "函数返回值的数据类型取决于 `return` 语句所带的表达式的数据类型",
              "在函数体内 `return` 语句可以出现 0 次或多次"
            ],
            "answer": 3,
            "explain": ""
          },
          {
            "id": "w2026-3-s7",
            "type": "single",
            "marks": 1,
            "stem": "若有定义 `int a[3][4];`，则对 `a` 数组元素不正确的引用是（ ）。",
            "options": [
              "`a[0][2*1]`",
              "`a[1][3]`",
              "`a[0][4]`",
              "`a[4-2][0]`"
            ],
            "answer": 2,
            "explain": ""
          },
          {
            "id": "w2026-3-s8",
            "type": "single",
            "marks": 1,
            "stem": "若有：`int x,y; scanf(\"x=%d,y=%d\",&x,&y);`，则能够使得 `x` 和 `y` 的值分别为 3 和 4 的正确输入方式为（ ）。",
            "options": [
              "`x=3 y=4`",
              "`x=3,y=4`",
              "`3,4`",
              "`3 4`"
            ],
            "answer": 1,
            "explain": ""
          },
          {
            "id": "w2026-3-s9",
            "type": "single",
            "marks": 1,
            "stem": "C 程序中使用条件分支语句 `if~else` 时，`else` 应与（ ）组成配对关系。",
            "options": [
              "同一复合语句内部的 `if`",
              "在其之前任意的 `if`",
              "在其之前未配对的最近的 `if`",
              "首行位置相同的 `if`"
            ],
            "answer": 2,
            "explain": ""
          },
          {
            "id": "w2026-3-s10",
            "type": "single",
            "marks": 1,
            "stem": "设有定义 `int k=0;`，则以下 `k` 值不是 1 的是（ ）。",
            "options": [
              "`k++`",
              "`k+=1`",
              "`++k`",
              "`k+1`"
            ],
            "answer": 3,
            "explain": ""
          },
          {
            "id": "w2026-3-s11",
            "type": "single",
            "marks": 1,
            "stem": "有数组定义和函数 `fun` 调用语句 `int a[3][4]; fun(a);`，则在函数 `fun` 定义时，对形参 `array` 的错误定义方式为（ ）。",
            "options": [
              "`fun(int array[][4])`",
              "`fun(int array[3][4])`",
              "`fun(int **array)`",
              "`fun(int (*array)[4])`"
            ],
            "answer": 2,
            "explain": ""
          },
          {
            "id": "w2026-3-s12",
            "type": "single",
            "marks": 1,
            "stem": "以下选项中，操作数必须是整型或字符型的运算符是（ ）。",
            "options": [
              "`++`",
              "`!`",
              "`%`",
              "`/`"
            ],
            "answer": 2,
            "explain": ""
          },
          {
            "id": "w2026-3-s13",
            "type": "single",
            "marks": 1,
            "stem": "关于 C 语言程序，以下叙述中正确的是（ ）。",
            "options": [
              "`main` 函数必须位于所有其他函数之前",
              "预处理命令属于一类特殊的 C 语言语句",
              "优先级高的运算符优先计算",
              "C 语言的输入和输出功能只能通过函数调用才能实现"
            ],
            "answer": 3,
            "explain": ""
          },
          {
            "id": "w2026-3-s14",
            "type": "single",
            "marks": 1,
            "stem": "以下程序的运行结果是（ ）。",
            "options": [
              "2",
              "3",
              "4",
              "5"
            ],
            "answer": 1,
            "explain": "",
            "code": "int a[2][3] = {0,1,2,3,4,5};\nint *p = a[0];\nprintf(\"%d\", p[3]);"
          },
          {
            "id": "w2026-3-s15",
            "type": "single",
            "marks": 1,
            "stem": "若有定义：",
            "options": [
              "`scanf(\"%d%s\", stu.num, &stu.name);`",
              "`scanf(\"%d%s\", &stu.num, stu.name);`",
              "`scanf(\"%d%s\", p->num, p->name);`",
              "`scanf(\"%d%s\", &p.num, &p.name);`"
            ],
            "answer": 1,
            "explain": "",
            "code": "struct student {\n    int num;\n    char name[16];\n}stu, *p=&stu;",
            "stemAfter": "则能够正确输入 `stu` 中 `num` 和 `name` 成员的语句是（ ）。"
          },
          {
            "id": "w2026-3-s16",
            "type": "single",
            "marks": 1,
            "stem": "若有语句 `int *point,a=4; point=&a;`，下面均代表地址的一组选项是（ ）。",
            "options": [
              "`a, point,*&a`",
              "`&*a, &a, *point`",
              "`&a, &*point, &point`",
              "`*&point, *&*point, &a`"
            ],
            "answer": 2,
            "explain": ""
          },
          {
            "id": "w2026-3-s17",
            "type": "single",
            "marks": 1,
            "stem": "关于 `break` 语句和 `continue` 语句，以下叙述中正确的是（ ）。",
            "options": [
              "`break` 语句和 `continue` 语句仅可用于循环语句",
              "`break` 语句可直接退出多层循环",
              "`continue` 语句提前结束本次循环",
              "`break` 语句在退出循环时可携带一个返回值"
            ],
            "answer": 2,
            "explain": ""
          },
          {
            "id": "w2026-3-s18",
            "type": "single",
            "marks": 1,
            "stem": "若有程序如下：",
            "options": [
              "3,3",
              "3,4",
              "4,4",
              "4,3"
            ],
            "answer": 1,
            "explain": "",
            "code": "void swap(int* x, int* y){\n    int *t;\n    t=x, x=y, y=t;\n}\nint main(){\n    int a=3, b=4;\n    swap(&a, &b);\n    printf(\"%d,%d\", a, b);\n}",
            "stemAfter": "则程序的输出为（ ）。"
          },
          {
            "id": "w2026-3-s19",
            "type": "single",
            "marks": 1,
            "stem": "若有定义：`char str[8]=\"Hello\",*p=str;`，则 `strlen(p)` 的值是（ ）。",
            "options": [
              "5",
              "6",
              "8",
              "不确定"
            ],
            "answer": 0,
            "explain": ""
          },
          {
            "id": "w2026-3-s20",
            "type": "single",
            "marks": 1,
            "stem": "已知 `ch` 是字符型变量，下面不正确的赋值语句是（ ）。",
            "options": [
              "`ch='a+b'`",
              "`ch='\\0'`",
              "`ch='7'+'9'`",
              "`ch=5+9`"
            ],
            "answer": 0,
            "explain": ""
          },
          {
            "id": "w2026-3-s21",
            "type": "single",
            "marks": 1,
            "stem": "以下程序的运行结果是（ ）。",
            "options": [
              "5",
              "6",
              "4",
              "7"
            ],
            "answer": 0,
            "explain": "",
            "code": "void fun(int *p, int n) {\n    int i,t;\n    for(i=0;i<n/2;i++){\n        t=*(p+i);\n        p[i]=p[n-1-i];\n        *(p+n-1-i)=t;}\n}\nint main() {\n    int i,a[10]={9,8,7,6,5,4,3,2,1,0};\n    fun(a,10);\n    printf(\"%3d\",a[5]);\n}"
          },
          {
            "id": "w2026-3-s22",
            "type": "single",
            "marks": 1,
            "stem": "若有：`int a[4][5], *p=*a;`，则以下选项中可以表示 `a[0][3]` 的是（ ）。",
            "options": [
              "`p[0][3]`",
              "`p[3]`",
              "`**(a+3)`",
              "`**a+3`"
            ],
            "answer": 1,
            "explain": ""
          },
          {
            "id": "w2026-3-s23",
            "type": "single",
            "marks": 1,
            "stem": "以下程序的运行结果是（ ）。",
            "options": [
              "1234",
              "4321",
              "10",
              "24"
            ],
            "answer": 2,
            "explain": "",
            "code": "int DigitSum(int n){\n    if(n/10 == 0) {\n        return n;\n    } else {\n        return DigitSum(n/10)+n%10;\n    }\n}\nint main (){\n    int number=1234;\n    printf(\"%d\",DigitSum(number));\n    printf(\"\\n\");\n}"
          },
          {
            "id": "w2026-3-s24",
            "type": "single",
            "marks": 1,
            "stem": "若有程序片段如下：",
            "options": [
              "0",
              "1",
              "2",
              "3"
            ],
            "answer": 1,
            "explain": "",
            "code": "int **p, i, j;\np = (int **)malloc(10*sizeof(int **));\nfor (i=0; i<10; i++) {\n    *(p+i) = (int *)malloc(5*sizeof(int));\n    for (j=0; j<5; j++) {\n        *(*(p+i)+j) = i*10+j;\n    }\n}",
            "stemAfter": "则上述程序片段执行结束后，`(*(p[4]+2))/(*(p[2]+4))` 的值是（ ）。"
          }
        ]
      },
      {
        "id": "w2026-3-2",
        "title": "二、不定项选择题",
        "marks": 12,
        "questions": [
          {
            "id": "w2026-3-m1",
            "type": "multi",
            "marks": 2,
            "stem": "如果打开文件时选用的文件操作方式为 `\"wb+\"`，以下说法正确的是（ ）。",
            "options": [
              "要打开的文件是二进制文件。",
              "要打开的文件必须存在。",
              "要打开的文件可以不存在。",
              "打开文件后可以读取数据。"
            ],
            "answer": [
              0,
              2,
              3
            ],
            "explain": ""
          },
          {
            "id": "w2026-3-m2",
            "type": "multi",
            "marks": 2,
            "stem": "关于函数的定义，以下选项中正确的有（ ）。",
            "options": [
              "函数定义具有原型声明的作用。",
              "函数定义时，若未指定返回值类型，则缺省为 `int` 类型。",
              "函数定义时，若返回值类型为 `void` 类型，则表示没有返回值。",
              "函数定义时，若函数名后的圆括号中写作 `void`，则表示没有参数。"
            ],
            "answer": [
              0,
              1,
              2,
              3
            ],
            "explain": ""
          },
          {
            "id": "w2026-3-m3",
            "type": "multi",
            "marks": 2,
            "stem": "以下选项中，当指针 `p` 为空指针时，其值为真的表达式有（ ）。",
            "options": [
              "`p`",
              "`!p`",
              "`p==NULL`",
              "`p=='\\0'`"
            ],
            "answer": [
              1,
              2,
              3
            ],
            "explain": ""
          },
          {
            "id": "w2026-3-m4",
            "type": "multi",
            "marks": 2,
            "stem": "以下说法正确的是（ ）。",
            "options": [
              "函数中的每个自动变量只在函数被调用时存在，在函数执行完毕退出时消失。",
              "外部变量必须定义在所有函数之外，且只能定义一次。",
              "函数的形参通常不需要单独分配内存。",
              "不同函数中具有相同名字的局部变量之间没有关联。"
            ],
            "answer": [
              0,
              1,
              3
            ],
            "explain": ""
          },
          {
            "id": "w2026-3-m5",
            "type": "multi",
            "marks": 2,
            "stem": "下列关于结构体类型和结构体变量的说法中，正确的是（ ）。",
            "options": [
              "“结构体”可将不同数据类型、但相互关联的一组数据，组合成一个有机整体使用。",
              "结构体类型中成员名，不可以与程序中的变量同名。",
              "“结构体类型名”和“数据项”的命名规则，与变量名相同。",
              "相同类型的结构体变量间可以相互赋值。"
            ],
            "answer": [
              0,
              2,
              3
            ],
            "explain": ""
          },
          {
            "id": "w2026-3-m6",
            "type": "multi",
            "marks": 2,
            "stem": "关于 C 语言中的 `switch` 语句，以下选项中正确的有（ ）。",
            "options": [
              "`switch` 语句是一种多分支语句。",
              "`switch` 语句中可以没有 `default` 分支。",
              "程序执行到下一个 `case` 时，跳出 `switch` 语句。",
              "`switch` 后的表达式可以是整型、字符型或浮点型。"
            ],
            "answer": [
              0,
              1
            ],
            "explain": ""
          }
        ]
      },
      {
        "id": "w2026-3-3",
        "title": "三、填空题",
        "marks": 20,
        "questions": [
          {
            "id": "w2026-3-f1",
            "type": "fill",
            "marks": 2,
            "stem": "定义 `int a=0, b=0, c=0;` 语句 `c=2>1?(a=1):(b=2);` 执行后，表达式 `a+b+c` 的值是____。",
            "blanks": [
              {
                "id": "w2026-3-f1-1",
                "label": "(1)",
                "answer": "2",
                "accept": [
                  "2"
                ]
              }
            ],
            "explain": "参考答案：(1) 2。`2 > 1` 成立，`c` 取 `a = 1` 的值 1，`b` 仍为 0，故 `a + b + c = 1 + 0 + 1 = 2`。"
          },
          {
            "id": "w2026-3-f2",
            "type": "fill",
            "marks": 2,
            "stem": "有 100 个数字从小到大排列，若使用二分法进行查找，则最多需要比较____次。",
            "blanks": [
              {
                "id": "w2026-3-f2-1",
                "label": "(2)",
                "answer": "7",
                "accept": [
                  "7"
                ]
              }
            ],
            "explain": "参考答案：(2) 7。二分查找的比较次数上界为 ⌊log₂100⌋ + 1 = 7。"
          },
          {
            "id": "w2026-3-f3",
            "type": "fill",
            "marks": 2,
            "stem": "已知 `a` 是一个 `double` 型的正数，写出一个赋值表达式，在它执行后 `a` 四舍五入保留两位小数____。（如 `a` 的值原本是 12.666666，执行完后变为 12.670000）",
            "blanks": [
              {
                "id": "w2026-3-f3-1",
                "label": "(3)",
                "answer": "a=(int)(a*100+0.5)/100.0",
                "accept": [
                  "a=(int)(a*100+0.5)/100.0",
                  "a = (int)(a * 100 + 0.5) / 100.0"
                ]
              }
            ],
            "explain": "参考答案：(3) `a=(int)(a*100+0.5)/100.0`。"
          },
          {
            "id": "w2026-3-f4",
            "type": "fill",
            "marks": 2,
            "stem": "定义 `char a[]=\"abcdef\";` 则语句 `printf(\"%s\", a + 2);` 的结果是____。",
            "blanks": [
              {
                "id": "w2026-3-f4-1",
                "label": "(4)",
                "answer": "cdef",
                "accept": [
                  "cdef"
                ]
              }
            ],
            "explain": "参考答案：(4) cdef。`a + 2` 从字符串第 3 个字符 `'c'` 开始输出。"
          },
          {
            "id": "w2026-3-f5",
            "type": "fill",
            "marks": 2,
            "stem": "若希望一个函数返回多个不同类型的数值，可以将返回值定义为____类型。",
            "blanks": [
              {
                "id": "w2026-3-f5-1",
                "label": "(5)",
                "answer": "结构体",
                "accept": [
                  "结构体",
                  "结构"
                ]
              }
            ],
            "explain": "参考答案：(5) 结构体（或结构）。"
          },
          {
            "id": "w2026-3-f6",
            "type": "fill",
            "marks": 4,
            "stem": "以下程序段运行后，输出结果应为：____ ____。",
            "blanks": [
              {
                "id": "w2026-3-f6-1",
                "label": "(6)",
                "answer": "-56",
                "accept": [
                  "-56"
                ]
              },
              {
                "id": "w2026-3-f6-2",
                "label": "(7)",
                "answer": "100",
                "accept": [
                  "100"
                ]
              }
            ],
            "explain": "参考答案：(6) -56，(7) 100。按 8 位有符号 `char` 计算（`y` 的初值 200 会转换为 -56）：依次执行后 `x` 先变为 44，`y` 变为 100，`x` 最后变为 -56；输出顺序为先 `x` 后 `y`。",
            "code": "char x = 100, y = 200;\ndo {\n    x = x + y, y = x - y, x = x - y;\n} while (0);\nprintf(\"%d %d\\n\", x, y);"
          },
          {
            "id": "w2026-3-f7",
            "type": "fill",
            "marks": 2,
            "stem": "程序段：`int i, s = 0; for (i = 1; i <= 100; i++) s += i;` 运行后，`s` 的值为____。",
            "blanks": [
              {
                "id": "w2026-3-f7-1",
                "label": "(8)",
                "answer": "5050",
                "accept": [
                  "5050"
                ]
              }
            ],
            "explain": "参考答案：(8) 5050。"
          },
          {
            "id": "w2026-3-f8",
            "type": "fill",
            "marks": 4,
            "stem": "设 `int a[2][3] = { {1, 2, 3}, {4, 5, 6} };`，则 `*(*(&a[0] + 1))` 的值为____，`*(&a[0][0] + 3)` 的值为____。",
            "blanks": [
              {
                "id": "w2026-3-f8-1",
                "label": "(9)",
                "answer": "4",
                "accept": [
                  "4"
                ]
              },
              {
                "id": "w2026-3-f8-2",
                "label": "(10)",
                "answer": "4",
                "accept": [
                  "4"
                ]
              }
            ],
            "explain": "参考答案：(9) 4，(10) 4。"
          }
        ]
      },
      {
        "id": "w2026-3-4",
        "title": "四、程序填空题",
        "marks": 20,
        "questions": [
          {
            "id": "w2026-3-pf1",
            "type": "fill",
            "marks": 5,
            "stem": "在一组有序的数据中查找数据，若找到则输出数据已在数组中，否则插入该元素。",
            "code": "#define N 10\nvoid insert(int a[], int n, int m, int x) {\n    int j; // 该函数将 x 插入在 a[m]\n    for ((1); j >= m; j--) a[j + 1] = a[j];\n    (2);\n}\nint main() {\n    int a[N + 1] = {N 个升序初始化值}, i, x, flag = 0;\n    scanf(\"%d\", &x); // 输入待查找的数 x\n    for (i = 0; i < N; i++) {\n        if (a[i] == x) {\n            (3);\n            break;\n        } else if ((4)) {\n            break;\n        }\n    }\n    if (flag == 1) {\n        printf(\"x is in array.\\n\");\n    } else if (i <= N) {\n            (5);\n    }\n}",
            "blanks": [
              {
                "id": "w2026-3-pf1-1",
                "label": "(1)",
                "answer": "j=n-1",
                "accept": [
                  "j=n-1",
                  "j = n - 1"
                ]
              },
              {
                "id": "w2026-3-pf1-2",
                "label": "(2)",
                "answer": "a[m]=x",
                "accept": [
                  "a[m]=x"
                ]
              },
              {
                "id": "w2026-3-pf1-3",
                "label": "(3)",
                "answer": "flag=1 或 flag+=1 或 flag=flag+1",
                "accept": [
                  "flag=1",
                  "flag+=1",
                  "flag=flag+1"
                ]
              },
              {
                "id": "w2026-3-pf1-4",
                "label": "(4)",
                "answer": "a[i]>x",
                "accept": [
                  "a[i]>x"
                ]
              },
              {
                "id": "w2026-3-pf1-5",
                "label": "(5)",
                "answer": "insert(a,N,i,x)",
                "accept": [
                  "insert(a,N,i,x)"
                ]
              }
            ],
            "explain": ""
          },
          {
            "id": "w2026-3-pf2",
            "type": "fill",
            "marks": 2,
            "stem": "完成程序，实现功能：将输入的大写字母转换为小写字母、小写字母转换为大写字母、其它字符不变。",
            "code": "int main() {\n    char c;\n    c = getchar();\n    switch ((c >= 'A') + (c > 'Z') + (c >= 'a') + (c > 'z')) {\n        case 1: (6); break;\n        case 3: (7); break;\n    }\n    printf(\"%c\", c);\n}",
            "blanks": [
              {
                "id": "w2026-3-pf2-1",
                "label": "(6)",
                "answer": "c=c-'A'+'a' 或 c=c+32",
                "accept": [
                  "c=c-'A'+'a'",
                  "c=c+32"
                ]
              },
              {
                "id": "w2026-3-pf2-2",
                "label": "(7)",
                "answer": "c=c-'a'+'A' 或 c=c-32",
                "accept": [
                  "c=c-'a'+'A'",
                  "c=c-32"
                ]
              }
            ],
            "explain": ""
          },
          {
            "id": "w2026-3-pf3",
            "type": "fill",
            "marks": 4,
            "stem": "有如下结构体类型，完成函数，实现用冒泡法按 score 降序对结构体数组 r 的元素进行排序。",
            "code": "struct student {\n    char name[20];\n    double score;\n};\nvoid BubbleSort(struct student r[], int n) { // 冒泡法排序\n    int i, j;\n    (8);\n    for (i = 0; i < n - 1; i++)\n        for ((9); j++)\n            if ((10)) { // 比较成绩\n                (11)\n            }\n}",
            "blanks": [
              {
                "id": "w2026-3-pf3-1",
                "label": "(8)",
                "answer": "struct student t（或其它变量名）",
                "accept": [
                  "struct student t",
                  "struct student temp",
                  "struct student tmp"
                ]
              },
              {
                "id": "w2026-3-pf3-2",
                "label": "(9)",
                "answer": "j=0; j<n-i-1",
                "accept": [
                  "j=0; j<n-i-1",
                  "j=0; j<n-1-i"
                ]
              },
              {
                "id": "w2026-3-pf3-3",
                "label": "(10)",
                "answer": "r[j].score<r[j+1].score 或反过来",
                "accept": [
                  "r[j].score<r[j+1].score",
                  "r[j+1].score>r[j].score"
                ]
              },
              {
                "id": "w2026-3-pf3-4",
                "label": "(11)",
                "answer": "t=r[j],r[j]=r[j+1],r[j+1]=t;（分号逗号都可以）",
                "accept": [
                  "t=r[j],r[j]=r[j+1],r[j+1]=t;",
                  "t=r[j];r[j]=r[j+1];r[j+1]=t;"
                ]
              }
            ],
            "explain": ""
          },
          {
            "id": "w2026-3-pf4",
            "type": "fill",
            "marks": 2,
            "stem": "完成程序，实现功能：输入整数 n 的值，逆序输出 n 的各位数字。例如：输入 3210，输出：0123。",
            "code": "int main() {\n    int n;\n    scanf(\"%d\", &n);\n    do {\n        printf(\"%d\", (12));\n    } while ((13));\n}",
            "blanks": [
              {
                "id": "w2026-3-pf4-1",
                "label": "(12)",
                "answer": "n % 10",
                "accept": [
                  "n % 10",
                  "n%10"
                ]
              },
              {
                "id": "w2026-3-pf4-2",
                "label": "(13)",
                "answer": "n /= 10 或 (n = n / 10) != 0 或 n = n / 10 或 (n /= 10) != 0",
                "accept": [
                  "n /= 10",
                  "n = n / 10",
                  "(n = n / 10) != 0",
                  "(n /= 10) != 0"
                ]
              }
            ],
            "explain": ""
          },
          {
            "id": "w2026-3-pf5",
            "type": "fill",
            "marks": 4,
            "stem": "完成程序，填上适当的语句，实现功能：将一组字符串从小到大排序后输出。",
            "code": "void sortstring((14)) {\n    int i, j, k;\n    for (i = 0; i < n - 1; i++) {\n        for (k = (15), j = (16); j < n; j++)\n            if (strcmp(p[j], p[k]) < 0) {\n                 k = j;\n            }\n        if (k != i) {\n             char *t;\n             t = p[i]; p[i] = p[k]; p[k] = t;\n        }\n    }\n}\nint main() {\n    char *name[5] = {\"Li Bai\", \"Du Fu\", \"Bai Juyi\", \"Du Mu\", \"Lu You\"};\n    int i;\n    sortstring(name, 5);\n    for (i = 0; i < 5; i++) {\n        printf(\"%s\\n\", (17));\n    }\n}",
            "blanks": [
              {
                "id": "w2026-3-pf5-1",
                "label": "(14)",
                "answer": "char **p, int n 或 char *p[5], int n",
                "accept": [
                  "char **p, int n",
                  "char *p[5], int n",
                  "char *p[], int n"
                ]
              },
              {
                "id": "w2026-3-pf5-2",
                "label": "(15)",
                "answer": "i",
                "accept": [
                  "i"
                ]
              },
              {
                "id": "w2026-3-pf5-3",
                "label": "(16)",
                "answer": "i+1",
                "accept": [
                  "i+1"
                ]
              },
              {
                "id": "w2026-3-pf5-4",
                "label": "(17)",
                "answer": "name[i] 或 *(name+i)",
                "accept": [
                  "name[i]",
                  "*(name+i)"
                ]
              }
            ],
            "explain": ""
          },
          {
            "id": "w2026-3-pf6",
            "type": "fill",
            "marks": 3,
            "stem": "以下函数的功能是计算 GPA 并返回。其中输入 n 是课程数，数组 gp[]是每门课程的绩点，数组 credit 是相应课程的学分。但程序中有三处错误。请写出错误语句的行号，并改正。",
            "code": "(1) void GPA(double gp[], int credit[], int n) {\n(2)     double s;\n(3)     int i = 0, c = 0;\n(4)     while (i < n) {\n(5)         s += gp[i] * credit[i];\n(6)         c += credit[++i];\n(7)     }\n(8)     return (s / c);\n(9) }",
            "blanks": [
              {
                "id": "w2026-3-pf6-1",
                "label": "(18)",
                "answer": "(1): void 替换为 double",
                "accept": [
                  "(1): void 替换为 double",
                  "(1): void 改为 double",
                  "(1) void 替换为 double",
                  "(1) void 改为 double",
                  "第(1)行：void 替换为 double",
                  "第(1)行：void 改为 double",
                  "第1行：void 替换为 double",
                  "第1行：void 改为 double"
                ]
              },
              {
                "id": "w2026-3-pf6-2",
                "label": "(19)",
                "answer": "(2): double s=0;",
                "accept": [
                  "(2): double s=0;",
                  "(2): double s = 0;",
                  "(2) double s=0;",
                  "第(2)行：double s=0;",
                  "第(2)行：double s = 0;",
                  "第(2)行：double s; 改为 double s=0;",
                  "第2行：double s=0;"
                ]
              },
              {
                "id": "w2026-3-pf6-3",
                "label": "(20)",
                "answer": "(6): c+=credit[i++];",
                "accept": [
                  "(6): c+=credit[i++];",
                  "(6) c+=credit[i++];",
                  "(6): c+=credit[++i]; 改为 c+=credit[i++];",
                  "第(6)行：c+=credit[i++];",
                  "第(6)行：c+=credit[++i]; 改为 c+=credit[i++];",
                  "第6行：c+=credit[i++];"
                ]
              }
            ],
            "explain": ""
          }
        ]
      },
      {
        "id": "w2026-3-5",
        "title": "五、画流程图题",
        "marks": 24,
        "questions": [
          {
            "id": "w2026-3-ft1",
            "type": "flowchart",
            "marks": 24,
            "stem": "有数组 `char txt[T] = \"USTC1958has33000...\"`，其中仅包含英文字母和数字，现需要将所有字母单独存放在一个数组中，形如 `char str[S] = \"USTChas...\"`，所有数字单独存放在另一个数组中，形如 `char num[N] = \"195833000...\"`，请用流程图描述该算法。",
            "reference": "参考答案流程图自上而下，含一条循环回边：\n（1）开始；\n（2）初始化 i←0、j←0、k←0；\n（3）判断 i>=T：成立（Yes）则转到“结束”，不成立（No）则继续；\n（4）判断当前字符是否为字母（图中判断框写作“text[i]=letters”）：若为字母（Yes），执行 str[j]←txt[i]、j←j+1；若不是字母（No），执行 num[k]←txt[i]、k←k+1；\n（5）两个分支汇合后执行 i←i+1，再经回边返回第（3）步的 i>=T 判断，如此循环，直到 i>=T 成立；\n（6）结束。",
            "referenceImageNote": "参考答案在 PDF 第29页",
            "explain": ""
          }
        ]
      }
    ]
  },
  {
    "id": "written2026-4",
    "label": "G",
    "title": "2026 复习用测试题（G）",
    "subtitle": "按 2026 课程题型整理的模拟综合测试题",
    "minutes": 120,
    "total": 100,
    "confidence": "依据《计算机程序设计复习用测试题-2026版》转录，非官方试题",
    "note": "本卷包含单选、不定项选择、填空、程序填空和画流程图；选择题、填空题和程序填空题自动判分，画流程图题交卷后对照参考答案自评。",
    "rationale": [
      "题目与参考答案来自《计算机程序设计复习用测试题-2026版》第 4 套。"
    ],
    "sections": [
      {
        "id": "w2026-4-1",
        "title": "一、单选题",
        "marks": 23,
        "questions": [
          {
            "id": "w2026-4-s1",
            "type": "single",
            "marks": 1,
            "stem": "关于 C 语言程序下列错误的是（ ）。",
            "options": [
              "每个 C 程序都必须在某个位置包含一个 `main()` 函数",
              "每个 C 程序都是由函数和变量组成的",
              "每个 C 程序都从 `main` 函数的起点开始执行",
              "由于 `main` 函数不能被任何函数调用，所以它不能带参数"
            ],
            "answer": 3,
            "explain": ""
          },
          {
            "id": "w2026-4-s2",
            "type": "single",
            "marks": 1,
            "stem": "下列 C 语言用户标识符中合法的是（ ）。",
            "options": [
              "`_sum`",
              "`2year`",
              "`long`",
              "`Mr.Wang`"
            ],
            "answer": 0,
            "explain": ""
          },
          {
            "id": "w2026-4-s3",
            "type": "single",
            "marks": 1,
            "stem": "将两个 8 位有符号数运算后的结果按 8 位无符号数处理其值为 160，实际上它代表（ ）。",
            "options": [
              "-95",
              "-96",
              "-128",
              "-160"
            ],
            "answer": 1,
            "explain": ""
          },
          {
            "id": "w2026-4-s4",
            "type": "single",
            "marks": 1,
            "stem": "逻辑运算符两侧运算对象的数据类型（ ）。",
            "options": [
              "只能是 0 或 1",
              "只能是 0 或非 0 正数",
              "只能是整型或字符型数据",
              "可以是任何类型的数据"
            ],
            "answer": 3,
            "explain": ""
          },
          {
            "id": "w2026-4-s5",
            "type": "single",
            "marks": 1,
            "stem": "以下程序所表示的分段函数是（ ）。",
            "options": [
              "f(x) = { 0 (x ≤ 0)，2x + 1 (x > 0) }",
              "f(x) = { 0 (x ≥ 0)，2x + 1 (x < 0) }",
              "f(x) = { 2x + 1 (x < 0)，0 (x ≥ 0) }",
              "f(x) = { 0 (x < 0)，2x + 1 (x ≥ 0) }"
            ],
            "answer": 3,
            "explain": "",
            "code": "int main() {\n    int x,y;\n    scanf(\"%d\",&x);\n    y=x>=0?2*x+1:0;\n    printf(\"x=%d:f(x)=%d\",x,y);\n}"
          },
          {
            "id": "w2026-4-s6",
            "type": "single",
            "marks": 1,
            "stem": "设有语句：`int a=2,b=3,c=4; float x=3.5,y=4.8;` 则表达式 `!(a+b)+c-1&&b+c/2` 和表达式 `x+a%3*(int)(x+y)%2/4` 的值分别为（ ）。",
            "options": [
              "0 和 3.50000",
              "1 和 3.50000",
              "0 和 4.50000",
              "1 和 4.50000"
            ],
            "answer": 1,
            "explain": ""
          },
          {
            "id": "w2026-4-s7",
            "type": "single",
            "marks": 1,
            "stem": "执行下列程序后，变量 `i` 的值是（ ）。",
            "options": [
              "20",
              "2",
              "11",
              "1"
            ],
            "answer": 1,
            "explain": "",
            "code": "int i=10,b=1;\nswitch ( i ) {\n    case 9: ++i;\n    case 10: i*2;\n    case 11: b=(i=++b,i+3,i/3);\n            break;\n    default : i+=1;\n}"
          },
          {
            "id": "w2026-4-s8",
            "type": "single",
            "marks": 1,
            "stem": "以下程序的输出结果是（ ）。",
            "options": [
              "101",
              "6",
              "15",
              "4"
            ],
            "answer": 3,
            "explain": "",
            "code": "int main() {\n    int a,b;\n    for(a=1,b=1;a<=100;a++) {\n        if(b>=10) { break; }\n        if(b%3==1) {\n            b+=3;\n            continue;\n        }\n    }\n    printf(\"%d\\n\",a);\n}"
          },
          {
            "id": "w2026-4-s9",
            "type": "single",
            "marks": 1,
            "stem": "在 C 语言程序中，有关函数的定义正确的是（ ）。",
            "options": [
              "函数的定义可以嵌套，但函数的调用不可以嵌套",
              "函数的定义不可以嵌套，但函数的调用可以嵌套",
              "函数的定义和函数的调用均不可以嵌套",
              "函数的定义和函数的均可以嵌套"
            ],
            "answer": 1,
            "explain": ""
          },
          {
            "id": "w2026-4-s10",
            "type": "single",
            "marks": 1,
            "stem": "以下程序的正确运行结果是（ ）。",
            "options": [
              "8 8 8",
              "8 11 14",
              "8 10 12",
              "8 9 10"
            ],
            "answer": 3,
            "explain": "",
            "code": "int f(int a) {\n    int b = 0;\n    static int c = 4;\n    b++; c++;\n    return(a + b + c);\n}\nint main() {\n    int a = 2, i;\n    for (i = 0; i < 3; i++) { printf(\"%4d\", f(a)); }\n}"
          },
          {
            "id": "w2026-4-s11",
            "type": "single",
            "marks": 1,
            "stem": "以下程序的运行结果是（ ）。",
            "options": [
              "2",
              "3",
              "4",
              "5"
            ],
            "answer": 1,
            "explain": "",
            "code": "int a[2][3] = {0,1,2,3,4,5};\nint *p = &a[0][0];\nprintf(\"%d\", p[1*3+0]);"
          },
          {
            "id": "w2026-4-s12",
            "type": "single",
            "marks": 1,
            "stem": "如下代码中，要获得“103”，以下描述不正确的是（ ）。",
            "options": [
              "`r->id`",
              "`r->next->id`",
              "`q->next->id`",
              "`p->next->next->id`"
            ],
            "answer": 1,
            "explain": "",
            "code": "struct ND {\n    int id;\n    struct ND *next;\n}*p,*q,*r;\np=(struct ND*)malloc(sizeof(struct ND)); p->id=101;\nq=(struct ND*)malloc(sizeof(struct ND)); q->id=102;\nr=(struct ND*)malloc(sizeof(struct ND)); r->id=103;\np->next=q;\nq->next=r;"
          },
          {
            "id": "w2026-4-s13",
            "type": "single",
            "marks": 1,
            "stem": "以下代码的输出结果是（ ）。",
            "options": [
              "2,2",
              "2,5",
              "4,2",
              "5,2"
            ],
            "answer": 3,
            "explain": "",
            "code": "int a[2][3]={1,2,3,4,5,6};\nint (*p)[3]=&a[0];\nprintf(\"%d,\",(*++p)[1]);\np=a;\nprintf(\"%d\",(*p)[1]);"
          },
          {
            "id": "w2026-4-s14",
            "type": "single",
            "marks": 1,
            "stem": "",
            "options": [
              "`mystrlen(s);`",
              "`mystrlen(&s[0]);`",
              "`mystrlen(p1);`",
              "`mystrlen(*p2);`"
            ],
            "answer": 3,
            "explain": "",
            "code": "int mystrlen(char *s) {\n    int n;\n    for (n = 0; *s != '\\0'; s++)\n        n++;\n    return n;\n}\nint main() {\n    char s[10]=\"USTC\";\n    char *p1=\"USTC\";\n    char *p2=p1;\n    ***\n}",
            "stemAfter": "在主函数中 `***` 处调用 `mystrlen` 函数的错误语句是（ ）。"
          },
          {
            "id": "w2026-4-s15",
            "type": "single",
            "marks": 1,
            "stem": "已知 `char x[]=\"hello\", y[]={'h','e','l','l','o'};` 则关于两个数组长度的正确描述是（ ）。",
            "options": [
              "相同",
              "`x` 大于 `y`",
              "`x` 小于 `y`",
              "以上答案都不对"
            ],
            "answer": 1,
            "explain": ""
          },
          {
            "id": "w2026-4-s16",
            "type": "single",
            "marks": 1,
            "stem": "已知学生记录及变量的定义如下",
            "options": [
              "`s.year=2005;`",
              "`ps.year=2005;`",
              "`ps->year=2005;`",
              "`s.birth.year=2005;`"
            ],
            "answer": 3,
            "explain": "",
            "code": "struct student {\n    int no;\n    char name[20];\n    char gender;\n    struct{int year,month,day;}birth;\n} s, *ps;\nps=&s;",
            "stemAfter": "以下能给 `s` 中的 `year` 成员赋值 2005 的语句是（ ）。"
          },
          {
            "id": "w2026-4-s17",
            "type": "single",
            "marks": 1,
            "stem": "当运行时输入：`abcd$abcde`，下面程序的运行结果是（ ）。",
            "options": [
              "abcd$abcde",
              "abcdend",
              "abcd$end",
              "abcd$abcdeend"
            ],
            "answer": 2,
            "explain": "",
            "code": "int main() {\n    while(putchar(getchar())!='$');\n    printf(\"end\");\n}"
          },
          {
            "id": "w2026-4-s18",
            "type": "single",
            "marks": 1,
            "stem": "下列语句中，将 `p` 定义成一个指针型变量的是（ ）。",
            "options": [
              "`double *p[5];`",
              "`double (*p)[5];`",
              "`double *p(5);`",
              "`double *p();`"
            ],
            "answer": 1,
            "explain": ""
          },
          {
            "id": "w2026-4-s19",
            "type": "single",
            "marks": 1,
            "stem": "以下程序的运行结果是（ ）。",
            "options": [
              "20 8 2 -1",
              "1 2 8",
              "8",
              "2 8 20"
            ],
            "answer": 3,
            "explain": "",
            "code": "void fun(int x) {\n    if(x/2>0) {\n        fun(x/2-2);\n        printf(\"%d \",x);\n    }\n}\nint main() {\n    fun(20);\n    printf(\"\\n\");\n}"
          },
          {
            "id": "w2026-4-s20",
            "type": "single",
            "marks": 1,
            "stem": "以下代码运行后，`i`、`j`、`k`、`m`、`n` 的输出结果为（ ）。",
            "options": [
              "8 1 10 5 6",
              "8 4 10 5 6",
              "1 1 11 6 5",
              "8 1 10 5 5"
            ],
            "answer": 0,
            "explain": "",
            "code": "int main() {\n    char *ps=\"0123456789\";\n    char buffer[]=\"Hello\";\n    int i=sizeof(ps);\n    int j=sizeof(*ps);\n    int k=strlen(ps);\n    int m=strlen(buffer);\n    int n=sizeof(buffer);\n    printf(\"%d %d %d %d %d\\n\",i,j,k,m,n);\n    return 0;\n}"
          },
          {
            "id": "w2026-4-s21",
            "type": "single",
            "marks": 1,
            "stem": "以下程序的运行结果是（ ）。",
            "options": [
              "5",
              "6",
              "4",
              "7"
            ],
            "answer": 0,
            "explain": "",
            "code": "void fun(int *p, int n) {\n    int i,t;\n    for(i=0;i<n/2;i++) {\n        t=*(p+i);\n        p[i]=p[n-1-i];\n        *(p+n-1-i)=t;\n    }\n}\nint main() {\n    int i,a[10]={9,8,7,6,5,4,3,2,1,0};\n    fun(a,10);\n    printf(\"%3d\",a[5]);\n}"
          },
          {
            "id": "w2026-4-s22",
            "type": "single",
            "marks": 1,
            "stem": "以下程序的运行结果是（ ）。",
            "options": [
              "E",
              "o",
              "p",
              "L"
            ],
            "answer": 2,
            "explain": "",
            "code": "struct {\n    int id;\n    char name[15];\n} stu[4]={2101,\"Darkness\",2102,\"Gorgeous\",2103,\"Light\",2104,\"Tread\"},*p=stu;\np++;\nprintf(\"%c\\n\",++p->name[1]);"
          },
          {
            "id": "w2026-4-s23",
            "type": "single",
            "marks": 1,
            "stem": "若有函数定义如下：",
            "options": [
              "0",
              "10",
              "45",
              "55"
            ],
            "answer": 3,
            "explain": "",
            "code": "int func(int n) {\n    if(n>0) {\n        return n+func(n-1);\n    }\n    return 0;\n}",
            "stemAfter": "则 `func(10)` 的值为（ ）。"
          }
        ]
      },
      {
        "id": "w2026-4-2",
        "title": "二、不定项选择题",
        "marks": 10,
        "questions": [
          {
            "id": "w2026-4-m1",
            "type": "multi",
            "marks": 2,
            "stem": "以下表达式的值是整型的有（ ）。",
            "options": [
              "`sizeof(double)`",
              "`3.5-0.5`",
              "`'x'`",
              "`3.5>0.5`"
            ],
            "answer": [
              0,
              2,
              3
            ],
            "explain": ""
          },
          {
            "id": "w2026-4-m2",
            "type": "multi",
            "marks": 2,
            "stem": "设 `x`、`y` 和 `z` 是 `int` 型变量，且 `x=3,y=4,z=5`，则下面表达式中值为 0 的是（ ）。",
            "options": [
              "`'x'&&'y'`",
              "`x>=y;`",
              "`x||y+z&&y-z`",
              "`!((x<y)&&!z||1)`"
            ],
            "answer": [
              1,
              3
            ],
            "explain": ""
          },
          {
            "id": "w2026-4-m3",
            "type": "multi",
            "marks": 2,
            "stem": "以下关于编译预处理的叙述中正确的是（ ）。",
            "options": [
              "预处理命令行必须以 `#` 开始",
              "一条有效的预处理命令必须单独占据一行",
              "预处理命令行只能位于源程序中所有语句之前",
              "预处理命令不是 C 语言本身的组成部分"
            ],
            "answer": [
              0,
              1,
              3
            ],
            "explain": ""
          },
          {
            "id": "w2026-4-m4",
            "type": "multi",
            "marks": 2,
            "stem": "若有说明语句如下：",
            "options": [
              "`a+2` 表示的是字符 `'t'` 所在存储单元的地址",
              "`p` 指向另外的字符串时，字符串的长度不受限制",
              "`*(p+i)` 等价于 `p[i]`",
              "`a` 中只能存放 10 个字符"
            ],
            "answer": [
              1,
              2
            ],
            "explain": "",
            "code": "char a[]=\"It is mine\";\nchar *p=a;",
            "stemAfter": "则以下正确的叙述是（ ）。"
          },
          {
            "id": "w2026-4-m5",
            "type": "multi",
            "marks": 2,
            "stem": "以下说法正确的是（ ）。",
            "options": [
              "在函数之外定义的变量是全局变量",
              "全局变量可以被本文件中的其他函数访问",
              "局部变量仅仅在其所在的函数内部范围内有效",
              "静态（`static`）变量的生存期贯穿于整个程序的运行期间"
            ],
            "answer": [
              0,
              1,
              2,
              3
            ],
            "explain": ""
          }
        ]
      },
      {
        "id": "w2026-4-3",
        "title": "三、填空题",
        "marks": 20,
        "questions": [
          {
            "id": "w2026-4-f1",
            "type": "fill",
            "marks": 2,
            "stem": "已定义 `float x = 213.82631;`，语句 `printf(\"%-4.2f\\n\", x);` 的输出结果是____。",
            "blanks": [
              {
                "id": "w2026-4-f1-1",
                "label": "(1)",
                "answer": "213.83",
                "accept": [
                  "213.83"
                ]
              }
            ],
            "explain": "参考答案：(1) 213.83。`%-4.2f` 表示左对齐、宽度 4、保留两位小数；`213.82631` 保留两位小数为 `213.83`，结果长度 6 大于字段宽度 4，按原样输出。"
          },
          {
            "id": "w2026-4-f2",
            "type": "fill",
            "marks": 2,
            "stem": "若有以下定义：`char c = '\\X41';`，则变量 `c` 中包含的字符个数为____。",
            "blanks": [
              {
                "id": "w2026-4-f2-1",
                "label": "(2)",
                "answer": "1",
                "accept": [
                  "1"
                ]
              }
            ],
            "explain": "参考答案：(2) 1。`char` 型变量只能存放一个字符。"
          },
          {
            "id": "w2026-4-f3",
            "type": "fill",
            "marks": 2,
            "stem": "有定义 `char str[] = \"\\nUSTC\\n2021\";`，则表达式 `sizeof(str) / sizeof(str[0])` 的值是：____。",
            "blanks": [
              {
                "id": "w2026-4-f3-1",
                "label": "(3)",
                "answer": "11",
                "accept": [
                  "11"
                ]
              }
            ],
            "explain": "参考答案：(3) 11。字符串含 10 个字符（两个 `\\n`、`USTC` 的 4 个字母和 `2021` 的 4 个数字），再加结尾的 `'\\0'`，共 11 字节；`sizeof(str) / sizeof(str[0])` 即 11。"
          },
          {
            "id": "w2026-4-f4",
            "type": "fill",
            "marks": 2,
            "stem": "若有以下定义：`char array[2] = \"0\", *p = array;`，则表达式 `(*p++) == '\\0'` 的值为：____。",
            "blanks": [
              {
                "id": "w2026-4-f4-1",
                "label": "(4)",
                "answer": "0",
                "accept": [
                  "0"
                ]
              }
            ],
            "explain": "参考答案：(4) 0。`array` 中存放字符串 `\"0\"`，首字符为 `'0'`；`*p++` 取出 `'0'` 并使 `p` 后移，`'0'` 不等于 `'\\0'`，故比较结果为 0。"
          },
          {
            "id": "w2026-4-f5",
            "type": "fill",
            "marks": 4,
            "stem": "程序中有下列程序语句：",
            "blanks": [
              {
                "id": "w2026-4-f5-1",
                "label": "(5)",
                "answer": "200",
                "accept": [
                  "200"
                ]
              },
              {
                "id": "w2026-4-f5-2",
                "label": "(6)",
                "answer": "100",
                "accept": [
                  "100"
                ]
              }
            ],
            "explain": "参考答案：(5) 200，(6) 100。`unsigned char` 的运算结果按 256 取模：`x+y=300` 得 44，`44-200=-156` 得 100，`44-100=-56` 得 200，故最后 `x=200`、`y=100`。",
            "code": "unsigned char x=100, y=200;\ndo{\n    x = x+y, y = x-y, x = x-y;\n}while (0);\nprintf (\"%d %d\\n\", x, y);",
            "stemAfter": "输出结果应为：____ ____。"
          },
          {
            "id": "w2026-4-f6",
            "type": "fill",
            "marks": 2,
            "stem": "设有定义 `char x, y;`，请写出描述“x、y 同时为小写字母或者同时为大写字母”的表达式：____。",
            "blanks": [
              {
                "id": "w2026-4-f6-1",
                "label": "(7)",
                "answer": "(x >= 'A' && y >= 'A' && x <= 'Z' && y <= 'Z' || x >= 'a' && y >= 'a' && x <= 'z' && y <= 'z')",
                "accept": [
                  "(x >= 'A' && y >= 'A' && x <= 'Z' && y <= 'Z' || x >= 'a' && y >= 'a' && x <= 'z' && y <= 'z')",
                  "((x >= 'A' && y >= 'A' && x <= 'Z' && y <= 'Z') || (x >= 'a' && y >= 'a' && x <= 'z' && y <= 'z'))",
                  "(x>='A'&&y>='A'&&x<='Z'&&y<='Z'||x>='a'&&y>='a'&&x<='z'&&y<='z')",
                  "((x >= 'a' && y >= 'a' && x <= 'z' && y <= 'z') || (x >= 'A' && y >= 'A' && x <= 'Z' && y <= 'Z'))"
                ]
              }
            ],
            "explain": "参考答案：(7) `(x >= 'A' && y >= 'A' && x <= 'Z' && y <= 'Z' || x >= 'a' && y >= 'a' && x <= 'z' && y <= 'z')`。`&&` 的优先级高于 `||`，该表达式等价于“x、y 同为大写字母或同为小写字母”。"
          },
          {
            "id": "w2026-4-f7",
            "type": "fill",
            "marks": 2,
            "stem": "定义 `int i=100;`，执行语句 `while (i-- > 0) { if (!i) break; }` 后，`i` 的值为____。",
            "blanks": [
              {
                "id": "w2026-4-f7-1",
                "label": "(8)",
                "answer": "0",
                "accept": [
                  "0"
                ]
              }
            ],
            "explain": "参考答案：(8) 0。当 `i` 减到 1 时，`i-- > 0` 成立且 `i` 变为 0；循环体内 `!i` 为真，执行 `break`，故 `i` 的最终值为 0。"
          },
          {
            "id": "w2026-4-f8",
            "type": "fill",
            "marks": 2,
            "stem": "函数调用语句 `fun(rec1,rec2+rec3,(rec4,rec5));` 含有的实参个数是____。",
            "blanks": [
              {
                "id": "w2026-4-f8-1",
                "label": "(9)",
                "answer": "3",
                "accept": [
                  "3"
                ]
              }
            ],
            "explain": "参考答案：(9) 3。实参依次为 `rec1`、`rec2+rec3` 和逗号表达式 `(rec4,rec5)`。"
          },
          {
            "id": "w2026-4-f9",
            "type": "fill",
            "marks": 2,
            "stem": "若有 `int i=1, a[10][5]={1,2,3,4,5,6,7,8,9,10}, (*p)[5]=a;`，则表达式 `*(*(p+i)+5)` 的值为____。",
            "blanks": [
              {
                "id": "w2026-4-f9-1",
                "label": "(10)",
                "answer": "0",
                "accept": [
                  "0"
                ]
              }
            ],
            "explain": "参考答案：(10) 0。`*(*(p+i)+5)` 即 `p[1][5]`；数组每行 5 个元素，越过第 2 行后落在 `a[2][0]`。初始化只给出前 10 个数，其余元素为 0，故结果为 0。"
          }
        ]
      },
      {
        "id": "w2026-4-4",
        "title": "四、程序填空题",
        "marks": 20,
        "questions": [
          {
            "id": "w2026-4-pf1",
            "type": "fill",
            "marks": 4,
            "stem": "统计给定数组 `a` 中素数的个数并输出",
            "code": "int prinum(int *a) {\n    int count=0,i,j,k;\n    for(i=0;i<10;i++) {\n        for (j=2;j<=a[i]-1;j++) {\n            if((1)) {\n                (2);;\n            }\n        }\n        if((3)) {\n            count++;\n        }\n    }\n    return count;\n}\nint main() {\n    int a[10]={11,3,50,17,81,9,10,101,111,12};\n    printf(\"prime numbers are: %d \\n\", prinum((4)));\n}",
            "blanks": [
              {
                "id": "w2026-4-pf1-1",
                "label": "(1)",
                "answer": "a[i]%j==0",
                "accept": [
                  "a[i]%j==0",
                  "a[i] % j == 0"
                ]
              },
              {
                "id": "w2026-4-pf1-2",
                "label": "(2)",
                "answer": "break",
                "accept": [
                  "break"
                ]
              },
              {
                "id": "w2026-4-pf1-3",
                "label": "(3)",
                "answer": "j==a[i]",
                "accept": [
                  "j==a[i]",
                  "j == a[i]"
                ]
              },
              {
                "id": "w2026-4-pf1-4",
                "label": "(4)",
                "answer": "a",
                "accept": [
                  "a"
                ]
              }
            ],
            "explain": ""
          },
          {
            "id": "w2026-4-pf2",
            "type": "fill",
            "marks": 4,
            "stem": "统计字符串中字母的个数，请填空。",
            "code": "int main() {\n    char str[50];\n    int i, (5);\n    scanf(\"%s\", (6));\n    for(i=0; (7);i++) {\n        if((8)) { j++; }\n    }\n    printf(\"j=%d\\n\",j);\n}",
            "blanks": [
              {
                "id": "w2026-4-pf2-1",
                "label": "(5)",
                "answer": "j=0",
                "accept": [
                  "j=0",
                  "j = 0"
                ]
              },
              {
                "id": "w2026-4-pf2-2",
                "label": "(6)",
                "answer": "str",
                "accept": [
                  "str"
                ]
              },
              {
                "id": "w2026-4-pf2-3",
                "label": "(7)",
                "answer": "str[i]!='\\0'或 i<strlen(str)",
                "accept": [
                  "str[i]!='\\0'",
                  "str[i] != '\\0'",
                  "i<strlen(str)",
                  "i < strlen(str)"
                ]
              },
              {
                "id": "w2026-4-pf2-4",
                "label": "(8)",
                "answer": "str[i]>='A'&&str[i]<='Z'||str[i]>='a'&&str[i]<='z'",
                "accept": [
                  "str[i]>='A'&&str[i]<='Z'||str[i]>='a'&&str[i]<='z'",
                  "str[i] >= 'A' && str[i] <= 'Z' || str[i] >= 'a' && str[i] <= 'z'",
                  "(str[i]>='A'&&str[i]<='Z')||(str[i]>='a'&&str[i]<='z')"
                ]
              }
            ],
            "explain": ""
          },
          {
            "id": "w2026-4-pf3",
            "type": "fill",
            "marks": 4,
            "stem": "数组 `a` 中存放 `N` 个由小到大排列的有序整数。把从键盘输入的整数 `m` 插入到数组 `a` 中，使插入后的数组 `a` 仍然有序，请填空。",
            "code": "#define N 6\nint main() {\n    int i,j,m;\n    int a[(9)]={10,20,30,40,50,60};\n    scanf(\"%d\",&m);\n    for(j=0;j<N;j++)\n        if((10)<a[j]) break;\n    for(i=N;i>j;i--)\n        a[i]=a[(11)];\n    a[j]=(12);\n    for(i=0;i<N+1;i++)\n        printf(\"%d\",a[i]);\n}",
            "blanks": [
              {
                "id": "w2026-4-pf3-1",
                "label": "(9)",
                "answer": "N+1",
                "accept": [
                  "N+1",
                  "N + 1"
                ]
              },
              {
                "id": "w2026-4-pf3-2",
                "label": "(10)",
                "answer": "m",
                "accept": [
                  "m"
                ]
              },
              {
                "id": "w2026-4-pf3-3",
                "label": "(11)",
                "answer": "i-1",
                "accept": [
                  "i-1",
                  "i - 1"
                ]
              },
              {
                "id": "w2026-4-pf3-4",
                "label": "(12)",
                "answer": "m",
                "accept": [
                  "m"
                ]
              }
            ],
            "explain": ""
          },
          {
            "id": "w2026-4-pf4",
            "type": "fill",
            "marks": 3,
            "stem": "下列函数 `tax` 根据收入金额 `salary` (≥0)对应不同税率计算应缴税额，并返回应缴税额。税率计算公式 `f(x)` 如下：\n\n`f(x) = { 0 (x < 1000)，5% (1000 ≤ x < 3500)，10% (3500 ≤ x < 5000)，15% (x ≥ 5000) }`",
            "code": "float tax(int salary){\n    switch ((13)) {\n        case 0:\n        case 1:\n            return 0;\n        case 2:\n        case 3:\n        case 4:\n        case 5:\n        case 6:\n            (14);\n        case 7:\n        case 8:\n        case 9:\n            return salary*0.1;\n        default:\n            (15);\n    };\n}",
            "blanks": [
              {
                "id": "w2026-4-pf4-1",
                "label": "(13)",
                "answer": "salary/500",
                "accept": [
                  "salary/500",
                  "salary / 500"
                ]
              },
              {
                "id": "w2026-4-pf4-2",
                "label": "(14)",
                "answer": "return salary*0.05;",
                "accept": [
                  "return salary*0.05;",
                  "return salary*0.05",
                  "return salary * 0.05;",
                  "return salary * 0.05"
                ]
              },
              {
                "id": "w2026-4-pf4-3",
                "label": "(15)",
                "answer": "return salary*0.15;",
                "accept": [
                  "return salary*0.15;",
                  "return salary*0.15",
                  "return salary * 0.15;",
                  "return salary * 0.15"
                ]
              }
            ],
            "explain": ""
          },
          {
            "id": "w2026-4-pf5",
            "type": "fill",
            "marks": 5,
            "stem": "折半查找算法。已知数组中的元素按照从小到大排列，本函数使用折半查找算法从数组中查找指定数字。若找到该数字，则返回该元素的下标；若未找到该数字，则返回 `-1`。",
            "code": "#include <stdio.h>\n#define N 11\nint binary_search (int *a, int n, int key)\n{\n    int low=0, mid, high=n-1;\n    while (low <= high) {\n        mid = (low + high) / 2;\n        if (key > a[mid]) {\n            low = (16);\n        } else if (key == a[mid]) {\n            return (17);\n        } else {\n            high = (18);\n        }\n    }\n    return (19);\n}\nint main()\n{\n    int a[N]={5, 13, 19, 21, 37, 56, 64, 75, 80, 88, 92};\n    int key, index;\n    printf(\"Input key: \\n\");\n    scanf(\"%d\", &key);\n    index = binary_search((20));\n    if (index < 0) {\n        printf(\"The key is not found!\\n\");\n    } else {\n        printf(\"index=%d, key=%d\\n\", index, key);\n    }\n}",
            "blanks": [
              {
                "id": "w2026-4-pf5-1",
                "label": "(16)",
                "answer": "mid+1",
                "accept": [
                  "mid+1",
                  "mid + 1"
                ]
              },
              {
                "id": "w2026-4-pf5-2",
                "label": "(17)",
                "answer": "mid 或 (mid)",
                "accept": [
                  "mid",
                  "(mid)"
                ]
              },
              {
                "id": "w2026-4-pf5-3",
                "label": "(18)",
                "answer": "mid-1",
                "accept": [
                  "mid-1",
                  "mid - 1"
                ]
              },
              {
                "id": "w2026-4-pf5-4",
                "label": "(19)",
                "answer": "-1",
                "accept": [
                  "-1"
                ]
              },
              {
                "id": "w2026-4-pf5-5",
                "label": "(20)",
                "answer": "a,N,key 或 a,11,key",
                "accept": [
                  "a,N,key",
                  "a,N,key ",
                  "a, N, key",
                  "a,11,key",
                  "a, 11, key"
                ]
              }
            ],
            "explain": ""
          }
        ]
      },
      {
        "id": "w2026-4-5",
        "title": "五、画流程图题",
        "marks": 27,
        "questions": [
          {
            "id": "w2026-4-ft1",
            "type": "flowchart",
            "marks": 27,
            "stem": "模块功能需求：从键盘输入一行字符串，统计以空格作为分隔的单词个数。请用流程图描述实现该模块功能的算法。假设以下变量已定义：\n\n`char c, str[200]; //字符数组 str 可以用于存储键盘输入的字符串`\n`int i, num=0, word=0; //num 作为单词计数器，word 可以作为新单词开始的标志量。`",
            "reference": "参考答案流程图主流程：开始 → 键盘输入字符串到 str 数组中 → 设置数组下标 i=0 → 读取字符 c=str[i++] → 判断 C!='\\0'。若不成立（N），转到“显示字符串单词个数 num”，然后结束；若成立（Y），进入循环体。循环体中先判断 C==' '：成立（Y）则执行“更新标志 word=0”；不成立（N）则继续判断 word==0：成立（Y）则执行“更新标志 word=1、更新计数 num++”，不成立（N）则不作处理。上述“word=0”处理框的出口、word==0 的 N 分支，以及“word=1、num++”处理框的出口，都经左侧回边返回到“读取字符 c=str[i++]”之前，继续读取下一字符；直到读到字符串结束符（C!='\\0' 为 N）才退出循环，显示 num 后结束。原图判断框中字符变量印作大写 C（题干定义为 c），流程含义不变。",
            "referenceImageNote": "参考答案在 PDF 第31页",
            "explain": ""
          }
        ]
      }
    ]
  }
]);
