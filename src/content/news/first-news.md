---
title: "Запуск приложения от видеокарты nvidia"
pubDate: 2025-12-21T00:00:00.000Z
description: "пример быстрого запуска"
draft: false
---

Надо в ~/.bashrc добавить строку:
```bash
alias nvidia-run='__NV_PRIME_RENDER_OFFLOAD=1 __GLX_VENDOR_LIBRARY_NAME=nvidia'
```

Тогда приложение можно будет запускать так:
```bash
nvidia-run glmark2
```