---
id: installation
title: "Installation Guide"
sidebar_label: "Installation"
description: "Install the tools used by Gojang development workflows."
---

# Installation Guide

## Go

Install the latest patch of a [supported Go release](https://go.dev/dl/), with a minimum version of 1.26.0. The bundled SQLite driver is written in Go, so you can build, run, test, migrate, and seed without installing a C compiler.

## Task

Gojang uses Task as the cross-platform command runner.

```bash
go install github.com/go-task/task/v3/cmd/task@latest
```

Windows users can also install Task with Chocolatey:

```powershell
choco install go-task
```

## Air

Air is optional, but recommended for live reload during local development.

```bash
go install github.com/air-verse/air@latest
```

## Project Setup

Follow the [Quick Start](./quick-start.md#run-gojang) to clone Gojang, configure `.env`, and run the app. The [Taskfile Commands Guide](./taskfile-guide.md) covers builds, tests, and database migrations.
