---
title: "Common Cloud Controls: 2026 in review"
slug: 2026-in-review
---

In 2026, FINOS Common Cloud Controls published catalogs for 11 cloud services plus a shared core, and expanded the tests that check them against real cloud environments.

<!-- truncate -->

[Common Cloud Controls](https://ccc.finos.org), or CCC, is an open standard for using public cloud safely in financial services. For each type of service, such as storage or key management, it describes what the service does, what could go wrong and which controls address it. Banks, cloud providers and vendors can all work from the same list instead of each writing their own.

## The v2026.11 release

The catalogs published in early November contain 136 controls and 279 testable requirements. They cover:

* **Data:** object storage, relational databases and vector databases
* **Security:** identity and access, encryption keys and secrets
* **Networking:** virtual private clouds and load balancers
* **Operations:** logging, monitoring and managed Kubernetes

Managed Kubernetes is new this year. Everything in the release can be [downloaded from GitHub](https://github.com/finos/common-cloud-controls/releases) or browsed on [grc.store](https://grc.store), where each catalog is signed so you can confirm where it came from.

## A shared format

In June, every catalog was upgraded to [Gemara](https://gemara.openssf.org), an open format for security and compliance information. The November release uses version 1.5. Releases are checked against the format automatically before they’re published. That means any tools that read Gemara Catalogs can read CCC.

It also makes CCC easier to connect to other frameworks. Links to sources such as MITRE ATT&CK now live in their own files, so they can be updated without touching the controls.

## From paper to practice

Controls only matter if you can tell whether they’re being met. This year we added tests that check how real cloud services behave, including object storage and managed Kubernetes. In December, the Kubernetes tests reached 100% compliance on the project’s own test clusters.

The work was on display at the [Open Source in Finance Forum in New York](https://events.linuxfoundation.org/archive/2026/open-source-finance-forum-new-york/program/schedule/) in November. Contributors from Morgan Stanley and RBC led a hands-on Kubernetes workshop, and other sessions showed CCC being used to speed up cloud service approvals and to support AI governance.

## A better front door

The website working group redesigned [ccc.finos.org](https://ccc.finos.org). You can now browse the catalogs, follow a guided path for getting started, and see test results next to the controls they relate to. The project’s governance was refreshed as well, and anyone can now raise a decision for the steering committee.

## Part of something bigger

CCC is one of several projects that are maintained together. **Gemara** provides the shared format for requirements and results. **Common Cloud Controls** uses it to describe what secure cloud services look like, and the **Open Source Project Security (OSPS) Baseline** uses it to do the same for open source projects. **Privateer** tests whether real systems measure up, and its [OSPS Baseline scanner](https://github.com/ossf/pvtr-github-repo-scanner) does that for GitHub repositories. You can read more on the [Gemara](https://gemara.openssf.org) and [Privateer](https://privateerproj.com) project sites.

These projects share maintainers as well as a format, so what we learn in one quickly reaches the others.

## What’s next

A key-value database catalog was merged in December and is awaiting release. Catalogs for AI services are already in development, along with more automated testing across cloud providers.

Thank you to the contributors, working group leads and member firms who made this year happen. To get involved, join a [working group meeting](https://finos.org/calendar) or [open an issue on GitHub](https://github.com/finos/common-cloud-controls/issues).
