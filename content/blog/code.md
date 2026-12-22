+++
title = "Code"
date = 2026-08-14
[taxonomies]
categories = ["Examples"]
tags = ["code", "c"]
[extra]
toc = true
+++

## C

```c
#include <stdio.h>

#define MAX 10

/* Print the first MAX Fibonacci numbers. */
int main(void)
{
	unsigned int a = 0, b = 1;

	for (int i = 0; i < MAX; i++) {
		unsigned int next = a + b;
		printf("%u\n", a);
		a = b;
		b = next;
	}
	return 0;
}
```

## Shell

```console
$ cc -Wall -o fib fib.c
$ ./fib | head -n 3
0
1
1
```

## Python

```python
def fib(n: int) -> list[int]:
    """Return the first n Fibonacci numbers."""
    a, b, out = 0, 1, []
    for _ in range(n):
        out.append(a)
        a, b = b, a + b
    return out

print(fib(10))
```

## Line numbers

```c,linenos,hl_lines=3
int add(int a, int b)
{
	return a + b;
}
```

## Diff

```diff
-#define MAX 10
+#define MAX 20
```
