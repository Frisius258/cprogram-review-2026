#include <stdio.h>
#include <stdlib.h>

typedef struct Node { int data; struct Node *next; } Node;

Node *create_tail(void) {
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

Node *remove_duplicates(Node *head) {
    Node *p = head, *pre, *q, *t;
    while (p != NULL) {
        pre = p;
        q = p->next;
        while (q != NULL) {
            if (q->data == p->data) {
                pre->next = q->next;
                t = q;
                q = q->next;
                free(t);
            } else {
                pre = q;
                q = q->next;
            }
        }
        p = p->next;
    }
    return head;
}

int count_list(Node *head) {
    int n = 0;
    while (head != NULL) { n++; head = head->next; }
    return n;
}

int main(void) {
    Node *head = create_tail(), *p;
    int first = 1;
    head = remove_duplicates(head);
    printf("count=%d\n", count_list(head));
    if (head == NULL) {
        printf("empty\n");
    } else {
        for (p = head; p != NULL; p = p->next) {
            if (!first) putchar(' ');
            printf("%d", p->data);
            first = 0;
        }
        putchar('\n');
    }
    return 0;
}
