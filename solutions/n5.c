#include <stdio.h>
#include <stdlib.h>

typedef struct Node { int data; struct Node *next; } Node;

Node *insert_sorted(Node *head, int x) {
    Node *newp = (Node *)malloc(sizeof(Node));
    Node *p = head, *pre = NULL;
    if (newp == NULL) return head;
    newp->data = x;
    newp->next = NULL;
    while (p != NULL && p->data <= x) { pre = p; p = p->next; }
    if (pre == NULL) { newp->next = head; return newp; }
    pre->next = newp;
    newp->next = p;
    return head;
}

int main(void) {
    Node *head = NULL, *tail = NULL, *p, *newp;
    int n, i, x;
    if (scanf("%d", &n) != 1) return 0;
    for (i = 0; i < n; i++) {
        if (scanf("%d", &x) != 1) break;
        p = (Node *)malloc(sizeof(Node));
        if (p == NULL) break;
        p->data = x; p->next = NULL;
        if (head == NULL) head = tail = p;
        else { tail->next = p; tail = p; }
    }
    if (scanf("%d", &x) == 1) head = insert_sorted(head, x);
    int first = 1;
    for (p = head; p != NULL; p = p->next) {
        if (!first) putchar(' ');
        printf("%d", p->data);
        first = 0;
    }
    putchar('\n');
    return 0;
}
