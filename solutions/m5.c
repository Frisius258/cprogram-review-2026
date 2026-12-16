#include <stdio.h>
#include <stdlib.h>

typedef struct Node {
    int data;
    struct Node *next;
} Node;

Node *create_tail(void) {
    Node *head = NULL, *tail = NULL, *p;
    int x;
    while (scanf("%d", &x) == 1 && x != -1) {
        p = (Node *)malloc(sizeof(Node));
        if (p == NULL) break;
        p->data = x;
        p->next = NULL;
        if (head == NULL) head = tail = p;
        else { tail->next = p; tail = p; }
    }
    return head;
}

Node *delete_multiples(Node *head) {
    Node *p = head, *pre = NULL, *t;
    while (p != NULL) {
        if (p->data % 3 == 0) {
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

Node *reverse(Node *head) {
    Node *pre = NULL, *cur = head, *next;
    while (cur != NULL) {
        next = cur->next;
        cur->next = pre;
        pre = cur;
        cur = next;
    }
    return pre;
}

int count_list(Node *head) {
    int n = 0;
    while (head != NULL) { n++; head = head->next; }
    return n;
}

int main(void) {
    Node *head = create_tail(), *p;
    int first = 1;
    head = delete_multiples(head);
    head = reverse(head);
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
