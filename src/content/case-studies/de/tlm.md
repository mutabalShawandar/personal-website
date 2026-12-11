---
title: TLM – ein kleines Sprachmodell, das Python refaktoriert
key: tlm
lang: de
order: 3
kicker: Bachelorarbeit · Universität Duisburg-Essen
summary: Ein Encoder-Decoder-Transformer, komplett von Grund auf gebaut und trainiert – ohne vortrainierte Gewichte, unter 10 Millionen Parametern. Er bekommt eine Funktion und eine Aufgabe und liefert die Änderung als anwendbaren SEARCH/REPLACE-Patch.
role: Forschung, Modell, Training & Evaluation
period: '2026'
status: Abgeschlossen · Gewichte öffentlich
stack: [PyTorch, Python, Hugging Face, CodeT5 (Baseline), BPE-Tokenizer]
facts:
  - { value: '< 10 Mio.', label: 'Parameter, ohne Vortraining' }
  - { value: '5', label: 'Refactoring-Aufgaben' }
  - { value: '39,9 %', label: 'korrekt angewendete Edits (TLM-M)' }
links:
  - { label: 'Code auf GitHub', href: 'https://github.com/mutabalShawandar/tlm-code-refactoring' }
  - { label: 'TLM-M auf Hugging Face', href: 'https://huggingface.co/omartra999/tlm-m-refactor' }
---

## Fragestellung

Große Code-Modelle sind teuer und schwer zu durchschauen. Wie weit kommt ein Modell, das klein genug ist, um es vollständig zu verstehen – und das ausschließlich auf einem kleinen, aufgabenspezifischen Datensatz trainiert wurde?

## Aufgaben

Das Modell beherrscht fünf Refactorings: **Umbenennen** eines Bezeichners an allen Stellen, **Vereinfachen** umständlicher Logik, **Deduplizieren** in eine gemeinsame Hilfsfunktion, **toten Code entfernen** und **Methode extrahieren**.

## Ansatz

- **Edits statt Neuschreiben:** Das Modell gibt einen SEARCH/REPLACE-Patch aus – klein, prüfbar und direkt auf echte Dateien anwendbar.
- **Copy-Pointer-Kopf:** Ein gelerntes Gate mischt Kopieren aus der Eingabe mit Generieren aus dem Vokabular – passend für Edits, bei denen die meisten Tokens schon im Input stehen.
- **Ein Modell, fünf Aufgaben:** Task-Embeddings pro Encoder-Schicht; eine Ablation zeigt, dass sie einen großen Teil der Leistung tragen.
- **Dreistufiges Training:** Span-Corruption-Vortraining mit 5-stufigem Curriculum, eine Brückenphase ins Patch-Format, dann Supervised Fine-Tuning.
- **Drei Größen** (3,1 / 6,1 / 9,9 Mio. Parameter) unter identischen Bedingungen, um den Effekt der Größe pro Aufgabe zu messen.

## Evaluation, die dem Modell nicht vertraut

Jede Ausgabe wird auf den Quellcode angewendet und pro Aufgabe geprüft. Die Bewertungsskripte wurden selbst auditiert, und ein ausführungsbasierter Test fängt Edits ab, die richtig aussehen, aber den Code brechen. Als ehrlicher Vergleich dient CodeT5-small – mit offiziellen Gewichten und von Grund auf neu trainiert –, um den Effekt der Architektur vom Effekt großer Vortrainingsdaten zu trennen.

## Ergebnisse

Auf 750 zurückgehaltenen Beispielen pro Aufgabe erreicht TLM-M **39,9 %** korrekt angewendete Edits, CodeT5-small mit 60 Mio. Parametern und großem Vortraining 55,6 %. Der Sprung von 3 auf 6 Mio. Parameter hilft vor allem beim Umbenennen; danach werden die Zuwächse klein. Die Arbeit zeigt, was ein Modell unter 10 Mio. Parametern leisten kann – nicht, dass es größere Systeme schlägt.

Die Gewichte aller drei Größen sind auf Hugging Face veröffentlicht.
