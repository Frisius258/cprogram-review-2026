#include <stdio.h>
#include <string.h>
#include <ctype.h>

int main(void) {
    char line[205], out[205], longest[205] = "";
    int i = 0, o = 0, words = 0, letters = 0, maxLen = 0;
    size_t len;

    if (!fgets(line, sizeof(line), stdin)) return 0;
    len = strlen(line);
    if (len > 0 && line[len - 1] == '\n') line[len - 1] = '\0';
    if (len > 1 && line[len - 2] == '\r') line[len - 2] = '\0';

    while (line[i] != '\0') {
        if (isalpha((unsigned char)line[i])) {
            int start = o, j = 0;
            while (isalpha((unsigned char)line[i])) {
                char c = (char)tolower((unsigned char)line[i]);
                out[o++] = (j == 0) ? (char)toupper((unsigned char)c) : c;
                i++;
                j++;
                letters++;
            }
            words++;
            if (j > maxLen) {
                maxLen = j;
                strncpy(longest, out + start, (size_t)j);
                longest[j] = '\0';
            }
        } else {
            out[o++] = line[i++];
        }
    }
    out[o] = '\0';
    printf("%s\n", out);
    printf("words=%d letters=%d\n", words, letters);
    printf("longest=%s\n", longest);
    return 0;
}
