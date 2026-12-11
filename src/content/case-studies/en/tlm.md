---
title: TLM – a tiny language model that refactors Python
key: tlm
lang: en
order: 3
kicker: Bachelor thesis · University of Duisburg-Essen
summary: An encoder-decoder transformer built and trained entirely from scratch – no pretrained weights, under 10 million parameters. Give it a function and a task, and it returns the edit as an applicable SEARCH/REPLACE patch.
role: Research, model, training & evaluation
period: '2026'
status: Completed · weights public
stack: [PyTorch, Python, Hugging Face, CodeT5 (baseline), BPE tokenizer]
facts:
  - { value: '< 10M', label: 'parameters, no pretraining' }
  - { value: '5', label: 'refactoring tasks' }
  - { value: '39.9%', label: 'correctly applied edits (TLM-M)' }
links:
  - { label: 'Code on GitHub', href: 'https://github.com/mutabalShawandar/tlm-code-refactoring' }
  - { label: 'TLM-M on Hugging Face', href: 'https://huggingface.co/omartra999/tlm-m-refactor' }
---

## The question

Large code models are expensive and hard to see inside. How far can you get with a model small enough to understand completely – trained only on a small, task-specific dataset?

## Tasks

The model handles five refactorings: **rename** an identifier everywhere it’s used, **simplify** verbose logic, **deduplicate** into a shared helper, **remove dead code**, and **extract method**.

## Approach

- **Edits, not rewrites:** the model emits a SEARCH/REPLACE patch – small, checkable and directly applicable to real files.
- **Copy-pointer head:** a learned gate blends copying from the input with generating from the vocabulary – a good fit for edits, where most output tokens already exist in the input.
- **One model, five tasks:** per-layer task embeddings on the encoder; an ablation shows they carry a large share of the score.
- **Three-stage training:** span-corruption pretraining on a 5-tier curriculum, a bridging stage into the patch format, then supervised fine-tuning.
- **Three sizes** (3.1 / 6.1 / 9.9M parameters) trained under identical conditions to measure the effect of scale per task.

## Evaluation that doesn’t trust the model

Every output is applied to the source and checked per task. The scorers were audited themselves, and an execution-based test catches edits that look right but break the code. CodeT5-small serves as an honest baseline – with its official weights and re-trained from scratch – to separate the effect of architecture from the effect of large-scale pretraining.

## Results

On 750 held-out examples per task, TLM-M reaches **39.9%** correctly applied edits; CodeT5-small, with 60M parameters and large-scale pretraining, reaches 55.6%. Going from 3M to 6M parameters helps most on rename; beyond that, gains are small. The thesis shows what a sub-10M model can do – not that it beats larger systems.

Weights for all three sizes are published on Hugging Face.
