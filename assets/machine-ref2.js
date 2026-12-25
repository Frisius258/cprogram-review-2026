/* 机考题第二套参考代码。
 * 在下方 MACHINE_REF2 中按题号提供即可，页面会追加显示“参考代码 2”。
 * 一个题也可以写成数组，以显示多套不同写法。
 *
 * window.MACHINE_REF2 = {
 *   m1: {
 *     label: '参考代码 2',
 *     noteTitle: '另一种思路',
 *     note: '可选说明',
 *     code: String.raw`#include <stdio.h>
 * ...
 * `
 *   }
 * };
 */
window.MACHINE_REF2 = window.MACHINE_REF2 || {};

Object.assign(window.MACHINE_REF2, {
  m1: {
    label: '参考代码 2（人类写法）',
    code: String.raw`#include <stdio.h>

int p[100005];

void init(int R){
    p[1] = 1;
    for(int i = 2; i <= R; i++)
        if(!p[i])
            for(int j = 2 * i; j <= R; j += i) p[j] = 1;
}

int main(void) {
    int L, R;
    scanf("%d%d", &L, &R);
    init(R);
    int cnt = 0;
    for(int i = L; i <= R; i ++){
        if(!p[i]){
            if(cnt && cnt % 5 == 0)
                puts("");
            printf("%d ", i);
            cnt ++;
        }
    }
    if(cnt) puts("");
    printf("count=%d", cnt);
    return 0;
}
`
  },
  m2: {
    label: '参考代码 2（人类写法）',
    code: String.raw`#include <stdio.h>

int main(void) {
    int m, n, a[12][12];
    scanf("%d%d", &m, &n);
    for(int i = 1; i <= m; i ++)
        for(int j = 1; j <= n; j ++)
            scanf("%d", &a[i][j]);
    int diag1 = 0, diag2 = 0;
    int mn = m > n ? m : n;
    for(int i = 1; i <= mn; i ++){
        for(int j = i + 1; j <= mn; j ++){
            int t = a[j][i];
            a[j][i] = a[i][j];
            a[i][j] = t;
        }
    }
    for(int i = 1; i <= n; i ++){
        for(int j = 1; j <= m; j ++)
            printf("%d ", a[i][j]);
        puts("");
    }
    if(m == n){
        for(int i = 1; i <= n; i ++)
            diag1 += a[i][i], diag2 += a[i][n - i + 1];
        printf("diag1=%d diag2=%d", diag1, diag2);
    }
    return 0;
}
`
  },
  m3: {
    label: '参考代码 2（人类写法）',
    code: String.raw`#include <stdio.h>
#include <string.h>
#include <ctype.h>

int main(void) {
    char line[205];
    fgets(line, sizeof(line), stdin);
    int f = 0, wCnt = 0, lCnt = 0, longest = 0, curl = 0;
    int ws = 0, we = 0;
    for(int i = 0; i < strlen(line); i++){
        char ch = line[i];
        if(isalpha(ch) && !f){
            f = 1, wCnt ++, curl++;
            ch = line[i] = toupper(ch);
            putchar(ch);
        }
        else if(isalpha(ch)){
            ch = line[i] = tolower(ch);
            putchar(ch);
            curl ++;
        }
        else{
            f = 0;
            lCnt += curl;
            if(curl > longest){
                longest = curl;
                ws = i - curl, we = i;
            }
            curl = 0;
            putchar(ch);
        }
    }
    printf("words=%d letters=%d\nlongest=", wCnt, lCnt);
    for(int i = ws; i < we; i ++){
        putchar(line[i]);
    }
    return 0;
}
`
  },
  m4: {
    label: '参考代码 2（人类写法）',
    code: String.raw`#include <stdio.h>
#include <string.h>
#define maxn 100003
int a[maxn], b[maxn];
int t[maxn];

void msort(int *a, int l, int r){
    if (l == r) return;
    int mid = l + r >> 1;
    msort(a, l, mid); msort(a, mid + 1, r);
    int i = l, j = mid + 1, k = l;
    while(i <= mid && j <= r){
        if(a[i] <= a[j]) t[k++] = a[i++];
        else t[k++] = a[j++];
    }
    while(i <= mid) t[k++] = a[i++];
    while(j <= r) t[k++] = a[j++];
    for(int i = l; i <= r; i ++)
        a[i] = t[i];
}

int main(void) {
    int n, m;
    scanf("%d%d", &n, &m);
    for(int i = 1; i <= n; i ++)
        scanf("%d", &a[i]);
    for(int i = 1; i <= m; i ++)
        scanf("%d", &b[i]);
    msort(a, 1, n);
    msort(b, 1, m);
    int i = 1, j = 1;
    while(i <= n && j <= m){
        if (a[i] > b[j++]) continue;
        else i++;
    }
    printf("%d", i - 1);
    return 0;
}
`
  },
  m5: {
    label: '参考代码 2（人类写法）',
    code: String.raw`#include <stdio.h>
#include <stdlib.h>

#define check(x) if(x==NULL)exit(1)

typedef struct Node {
    int data;
    struct Node *next;
} Node;

int count = 0;

Node *createList(){
    Node *head = NULL;
    Node *tail = NULL;
    int num;
    while(scanf("%d", &num) == 1 && num != -1){
        Node *tmp = (Node *)malloc(sizeof(Node));
        check(tmp);
        tmp->data = num;
        tmp->next = NULL;
        if(head == NULL)
            head = tail = tmp;
        else{
            tail->next = tmp;
            tail = tmp;
        }
        ++ count;
    }
    return head;
}

Node* removeMulti3(Node* head){
    Node *cur = head;
    Node *pre = NULL;
    while(cur){
        if(cur->data % 3 == 0){
            Node *tmp = cur;
            if(pre == NULL)
                head = cur->next;
            else
                pre->next = cur->next;
            cur = cur->next;
            free(tmp);
            -- count;
        }
        else{
            pre = cur;
            cur = cur->next;
        }   
    }
    return head;
}

Node *reverse(Node *head){
    Node *cur = head;
    Node *pre = NULL;
    while(cur){
        Node *nxt = cur->next;
        cur->next = pre;
        pre = cur; 
        cur = nxt;
    }
    return pre;
}

void output(Node *cur){
    if(count)
        printf("count=%d\n", count);
    else
        printf("count=0\nempty");
    while(cur){
        printf("%d ", cur->data);
        cur = cur->next;
    }
}

int main(void) {
    /* TODO: 建表、删除 3 的倍数、逆置、输出 */
    Node *head = createList();
    head = removeMulti3(head);
    head = reverse(head);
    output(head);
    return 0;
}
`
  },
  n1: {
    label: '参考代码 2（人类写法）',
    code: String.raw`#include <stdio.h>

#define maxn 100005

int is_not_prime[maxn];

void init(int R){
    is_not_prime[1] = 1;
    for(int i = 2; i <= R; i ++)
        if(!is_not_prime[i])
            for(int j = i << 1; j <= R; j += i)
                is_not_prime[j] = 1;
}

int is_pal(int num){
    int revnum = 0, tmp = num;
    while(tmp){
        revnum = revnum * 10 + tmp % 10;
        tmp /= 10;
    }
    return revnum == num;
}

int main(void) {
    int L, R;
    scanf("%d%d", &L, &R);
    init(R);
    int cnt = 0;
    for(int i = L; i <= R; ++i){
        if(is_not_prime[i])
            continue;
        if(is_pal(i)){
            printf("%d\n", i);
            ++ cnt;
        }
    }
    printf("count=%d", cnt);
    return 0;
}
`
  },
  n2: {
    label: '参考代码 2（人类写法）',
    code: String.raw`#include <stdio.h>
#include <string.h>
#define inf 0x3f3f3f3f

int main(void) {
    int m, n, a[10][10];
    scanf("%d%d", &m, &n);
    int rowMin[10];
    memset(rowMin, 0x3f, sizeof(rowMin));
    for(int i = 0; i < m; ++ i)
        for(int j = 0; j < n; ++ j){
            scanf("%d", &a[i][j]);
            if (a[i][j] < rowMin[i])
                rowMin[i] = a[i][j];
        }
    int foundit = 0, val = -inf;
    int row = 0, col = 0;
    for(int i = 0; i < m; ++ i){
        if (foundit) break;
        for(int j = 0; j < n; ++ j){
            if (a[i][j] == rowMin[i]){
                int maxCol = -inf, index = 0;
                for(int k = 0; k < m; ++ k){
                    if (maxCol < a[k][j]){
                        index = k;
                        maxCol = a[k][j];
                    }
                }
                if (i == index){
                    foundit = 1;
                    val = a[i][j];
                    row = i, col = j;
                    break;
                }
            }
        }
    }
    if(foundit)
        printf("row=%d col=%d value=%d", row + 1, col + 1, val);
    else
        printf("none");
    return 0;
}
`
  },
  n3: {
    label: '参考代码 2（人类写法）',
    code: String.raw`#include <stdio.h>
#include <string.h>

#define maxn 100002
char s[maxn], old[maxn / 10], new[maxn / 10], res[maxn * 10];
int pi[maxn / 10];
int main(void) {
    scanf("%s %s %s", s, old, new);
    int n = strlen(s), m = strlen(old), l = strlen(new);
    for(int i = 1, j = 0; i < m; ++ i){
        while(j > 0 && old[i] != old[j])
            j = pi[j - 1];
        if (old[i] == old[j])
            j++;
        pi[i] = j;
    }

    int pos[maxn], pcnt = 0;
    for(int i = 0, j = 0; i < n; ++ i){
        while(j > 0 && s[i] != old[j])
            j = pi[j - 1];
        if (s[i] == old[j])
            j++;
        if (j == m) {
            pos[pcnt++] = i - m + 1;
            j = 0;
        }
    }
    int rlen = 0, idx = 0;
    for(int p = 0; p < pcnt; ++ p) {
        while(idx < pos[p])
            res[rlen++] = s[idx++];
        for(int k = 0; k < l; ++ k)
            res[rlen++] = new[k];
        idx = pos[p] + m;
    }
    while (idx < n)
        res[rlen++] = s[idx++];
    res[rlen] = '\0';
    printf("%s", res);
    return 0;
}
`
  },
  n4: {
    label: '参考代码 2（人类写法）',
    code: String.raw`#include <stdio.h>

#define maxn 100004
#define elif else if

int a[maxn];
int main(void) {
    int n;
    scanf("%d", &n);
    for(int i = 1; i <= n; i++)
        scanf("%d", &a[i]);
    int ascend = 1, descend = 1;
    for(int i = 2; i <= n; i ++){
        if(a[i] > a[i - 1]) descend = ascend + 1;
        elif(a[i] < a[i - 1]) ascend = descend + 1;
    }
    printf("%d", descend > ascend ? descend : ascend);
    return 0;
}
`
  },
  n5: {
    label: '参考代码 2（人类写法）',
    code: String.raw`#include <stdio.h>
#include <stdlib.h>

#define check(x) if(x==NULL)exit(1)
typedef struct Node {
    int data;
    struct Node *next;
} Node;

void output(Node* head){
    while(head){
        printf("%d ", head->data);
        head = head->next;
    }
}

Node* createList(int len){
    Node* head = NULL;
    Node* tail = NULL;
    for (int i = 0; i < len; ++ i){
        Node* tmp = (Node*)malloc(sizeof(Node));
        check(tmp);
        tmp->next = NULL;
        scanf("%d", &tmp->data);
        if(head == NULL)
            head = tail = tmp;
        else{
            tail->next = tmp;
            tail = tmp;
        }
    }
    return head;
}

Node *insert(Node* head, int num){
    Node *cur = head, *pre = NULL;
    while(cur && cur->data <= num){
        pre = cur;
        cur = cur->next;
    }
    Node* tmp = (Node*)malloc(sizeof(Node));
    tmp->data = num;
    tmp->next = NULL;
    if(pre == NULL){
        tmp->next = head;
        return tmp;   
    }
    pre->next = tmp;
    tmp->next = cur;
    return head;
}

int main(void) {
    int n;
    scanf("%d", &n);
    Node *head = createList(n);
    int m;
    scanf("%d", &m);
    head = insert(head, m);
    output(head);
    return 0;
}
`
  },
  p1: {
    label: '参考代码 2（人类写法）',
    code: String.raw`#include <stdio.h>

int qpow(int n, int r){
    if(r == 0) return 1;
    if(r == 1) return n;
    int res = qpow(n, r >> 1);
    if(r & 1) return n * res * res;
    return res * res;
}

int nac(int num){
    int sum = 0, tmp = num, dig = 0;
    while(tmp) tmp/=10, dig++;
    tmp = num;
    while(tmp){
        sum += qpow(tmp % 10, dig);
        tmp /= 10;
    }
    return num == sum;
}

int main(void) {
    int L, R;
    int cnt = 0;
    scanf("%d%d", &L, &R);
    for(int i = L; i <= R; i ++){
        if(nac(i)){
            printf("%d\n", i);
            ++cnt;
        }
    }
    printf("count=%d", cnt);
    return 0;
}
`
  },
  p2: {
    label: '参考代码 2（人类写法）',
    code: String.raw`#include <stdio.h>

int a[12][12], b[12][12];
int main(void) {
    int m, n;
    scanf("%d%d", &m, &n);
    for(int i = 0; i < m; i ++)
        for(int j = 0; j < n; j ++)
            scanf("%d", &a[i][j]);
    for(int i = 0; i < m; i ++)
        for(int j = 0; j < n; j ++)
            b[j][m - 1 - i] = a[i][j];
    for(int i = 0; i < n; i ++){
        for(int j = 0; j < m; j ++){
            if(j) putchar(' ');
            printf("%d", b[i][j]);
        }
        puts("");
    }
        
    return 0;
}
`
  },
  p3: {
    label: '参考代码 2（人类写法）',
    code: String.raw`#include <stdio.h>
#include <string.h>

int a1[26], a2[26];

int main(void) {
    char a[101], b[101];
    scanf("%100s %100s", a, b);
    int l1 = strlen(a), l2 = strlen(b);
    while(l1) a1[a[--l1] - 'a']++;
    while(l2) a2[b[--l2] - 'a']++;
    for(int i = 0; i < 26; i ++)
        if(a1[i] == a2[i])
            continue;
        else{
            printf("NO\n");
            return 0;
        }
    printf("YE5\n");
    return 0;
}
`
  },
  p4: {
    label: '参考代码 2（人类写法）',
    code: String.raw`#include <stdio.h>

#define maxn 100005
#define elif else if
#define max(a,b) ((a)>(b)?(a):(b))

int a[maxn];
int main(void) {
    int n, ans = 0;
    scanf("%d", &n);
    for(int i = 1; i <= n; i++)
        scanf("%d", &a[i]);
    for(int i = 1; i < n; i ++)
        ans += max(a[i + 1] - a[i], 0);
    printf("%d", ans);
    return 0;
}
`
  },
  p5: {
    label: '参考代码 2（人类写法）',
    code: String.raw`#include <stdio.h>
#include <stdlib.h>

#define check(x) if(x==NULL)exit(1)

typedef struct Node {
    int data;
    struct Node *next;
} Node;

int count;
Node *createList(){
    Node *head = (Node*)malloc(sizeof(Node));
    head->next = NULL;
    Node *tail = head;
    int x;
    while((scanf("%d", &x) == 1) && ~x){
        Node *cur = head->next;
        while(cur && cur->data != x) cur = cur->next;
        if(cur != NULL) continue;
        count ++;
        Node *tmp = (Node*)malloc(sizeof(Node));
        check(tmp);
        tmp->data = x;
        tmp->next = NULL;
        tail->next = tmp;
        tail = tmp;
    }
    return head;
}

void output(Node* head){
    Node* cur = head->next;
    if (!count){
        printf("count=0\nempty");
        return;
    }
    printf("count=%d\n", count);
    int first = 1;
    while(cur){
        if(!first) putchar(' ');
        printf("%d", cur->data);
        first = 0;
        cur = cur->next;
    }
}

int main(void) {
    Node *head = createList();
    output(head);
    return 0;
}
`
  },
  q1: {
    label: '参考代码 2（人类写法）',
    code: String.raw`#include <stdio.h>
#include <stdlib.h>

#define maxn 100005

typedef struct span{
    int s;
    int e;
}span;
span a[maxn];

int cmp(const void *a, const void *b){
    const span *x = (const span *)a;
    const span *y = (const span *)b;
    if (x->e != y->e) return x->e - y->e;
    return x->s - y->s;
}

signed main(void){
    int n;
    scanf("%d" ,&n);
    for(int i = 1; i <= n; i++)
        scanf("%d%d", &a[i].s, &a[i].e);
    qsort(a + 1, n, sizeof(span), cmp);
    int ans = 1;
    int e = a[1].e;
    for(int i = 2; i <= n; i++){
        if(a[i].s >= e) ans ++, e = a[i].e;
    }
    printf("%d", ans);

    return 0;
}
`
  },
  q2: {
    label: '参考代码 2（人类写法）',
    code: String.raw`#include <stdio.h>

#define maxn 100005
#define elif else if
#define int long long
int a[maxn], b[maxn];

signed main(void) {
    int n, ans = 0;
    scanf("%lld", &n);
    for(int i = 0; i < n; i ++){
        scanf("%lld", &a[i]);
        b[i] = 1;
    }
    for(int i = 1; i < n; i ++)
        if(a[i] > a[i - 1] && b[i] <= b[i - 1]) b[i] = b[i - 1] + 1;
    for(int i = n - 2; ~i; i --)
        if(a[i] > a[i + 1] && b[i] <= b[i + 1]) b[i] = b[i + 1] + 1;
    if(a[0] > a[n - 1] && b[0] <= b[n - 1]){
        b[0] = b[n - 1] + 1;
        for(int i = 1; i < n; i ++)
            if(a[i] > a[i - 1] && b[i] <= b[i - 1]) b[i] = b[i - 1] + 1;
            else break;
    }
    elif (a[n - 1] > a[0] && b[n - 1] <= b[0]){
        b[n - 1] = b[0] + 1;
        for(int i = n - 2; ~i; i --)
            if(a[i] > a[i + 1] && b[i] <= b[i + 1]) b[i] = b[i + 1] + 1;
            else break;
    }
    for(int i = 0; i < n; i ++) ans += b[i];
    printf("%lld", ans);

    return 0;
}
`
  },
  q3: {
    label: '参考代码 2（人类写法）',
    code: String.raw`#include <stdio.h>
#include <string.h>

#define maxn 5005

char from[maxn];
char to[maxn];

int main(void) {
    from[0] = '1';
    int n;
    scanf("%d", &n);
    for(int step = 1; step < n; step++){
        int l = strlen(from);
        int num = from[0], cnt = 1, ncnt = 0;
        for(int i = 1; i < l; i ++){
            if(num == from[i])
                cnt ++;
            else{
                to[ncnt++] = cnt + '0';
                to[ncnt++] = num;
                num = from[i], cnt = 1;
            }
        }
        to[ncnt++] = cnt + '0';
        to[ncnt] = num;
        memcpy(from, to, sizeof(from));
    }
    printf("%s", from);
    return 0;
}
`
  },
  q4: {
    label: '参考代码 2（人类写法）',
    code: String.raw`#include <stdio.h>

#define mod 1000000007
#define int long long

signed main(void){
    int n, m;
    scanf("%lld %lld", &n, &m);
    int k = n > m ? m : n;
    int Sumi = (k + 1) * k / 2 % mod;
    int Sumi_square = (k + 1) * k * (k * 2 + 1) / 6 % mod;
    int ans = n * m % mod * Sumi % mod - (n + m) % mod * Sumi_square % mod + Sumi * Sumi % mod;
    ans %= mod;
    if (ans < 0) ans += mod;
    printf("%lld\n", ans);
    return 0;
}
`
  },
  q5: {
    label: '参考代码 2（人类写法）',
    code: String.raw`#include <stdio.h>

#define int long long
#define mod 1000000007
#define maxn 1002

int primes[maxn / 2], pcnt;
int is_not_p[maxn];
int fac[maxn / 2];
void init(int n){
    is_not_p[1] = 1;
    for(int i = 2; i <= n; i ++){
        if(is_not_p[i]) continue;
        primes[++pcnt] = i;
        for(int j = i << 1; j <= n; j += i)
            is_not_p[j] = 1;
    }
}

signed main(void){
    int n, ans = 1;
    scanf("%lld", &n);
    init(n);
    for(int i = 2, t = 2; i <= n; i ++, t = i)
        for(int j = 1; j <= pcnt && t; j ++)
            while(t % primes[j] == 0) t /= primes[j], ++ fac[j];
    for(int i = 1; i <= pcnt; i ++)
        ans = ans * (fac[i] + 1) % mod;
    printf("%lld", ans);
    return 0;
}
`
  },
  r1: {
    label: '参考代码 2（人类写法）',
    code: String.raw`#include <stdio.h>

#define maxn 100005
int a[maxn];

signed main(void){
    int n;
    scanf("%d", &n);
    for(int i = 0; i < n; i ++)
        scanf("%d", &a[i]);

    int max_reach = 0, ans = 0, cur_reach = 0;
    for(int i = 0; i < n; i ++){
        if (a[i] + i > max_reach) max_reach = a[i] + i;
        if (i == cur_reach){
            if (i == max_reach) break;
            cur_reach = max_reach, ans ++;
            if (max_reach >= n - 1) break;
        }
    }
    if(max_reach >= n - 1) printf("%d", ans);
    else printf("-1");
    return 0;
}
`
  },
  r2: {
    label: '参考代码 2（人类写法）',
    code: String.raw`#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define maxn 1005

char *s[maxn];

int cmp(const void *pa, const void *pb) {
    const char *a = *(const char * const *)pa;
    const char *b = *(const char * const *)pb;
    int la = strlen(a), lb = strlen(b);
    for (int i = 0; i < la + lb; i++){
        //Fake cat
        char ca = i < la ? a[i] : b[i - la];
        char cb = i < lb ? b[i] : a[i - lb];
        if (ca != cb) return ca < cb ? -1 : 1;
    }
    return 0;
}

int main(void){
    int n;
    scanf("%d", &n);
    for (int i = 0; i < n; i++){
        s[i] = (char *)malloc(12);
        scanf("%s", s[i]);
    }
    qsort(s, n, sizeof(char *), cmp);
    for (int i = 0; i < n; i++){
        printf("%s", s[i]);
        free(s[i]);
    }
    return 0;
}
`
  },
  r3: {
    label: '参考代码 2（人类写法）',
    code: String.raw`#include <stdio.h>

int is_run(int n){
    if (n % 100 == 0)
        return n % 400 == 0;
    return n % 4 == 0;
}

int has2(int n){
    while(n){
        if (n % 10 == 2) return 1;
        n /= 10;
    }
    return 0;
}

signed main(void){
    int a, b;
    scanf("%d%d", &a, &b);
    int ans = 0;
    for(int i = a; i <= b; i ++){
        if (has2(i))
            ans += 365 + is_run(i);
        else
            ans += 179 + is_run(i);
    }
    printf("%d", ans);
    return 0;
}
`
  },
  r4: {
    label: '参考代码 2（人类写法）',
    code: String.raw`#include <stdio.h>

#define maxn 10000002

int ntp[maxn];
void init(int n){
    ntp[1] = 1;
    for (int i = 2; i <= n; i++)
        if (! ntp[i])
            for(int j = i << 1; j <= n; j += i)
                ntp[j] =  1;
}

signed main(void){
    int L, R;
    scanf("%d%d", &L, &R);
    init(R);
    int ans = 0;
    if (L == 1) --ans;
    for (int i = L; i <= R; i++)
        if(ntp[i]) ans ++;
    printf("%d", ans);
    return 0;
}
`
  }
});
