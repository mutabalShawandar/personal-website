---
title: Selbst gehostetes RAG für Unternehmenswissen
key: company-rag
lang: de
order: 1
kicker: KI-Lösung · Kundenprojekte
summary: Ein standardisiertes RAG-Setup, mit dem Mitarbeitende ihre eigenen Dokumente in Alltagssprache befragen – auf Deutsch und Englisch, mit Modellen aus der EU und auf Servern des Kunden. Mehrfach ausgerollt und im täglichen Einsatz.
role: Konzeption, Entwicklung, Rollout & Betrieb
period: seit 2026
status: Im Einsatz bei mehreren Unternehmen
stack: [AnythingLLM, IONOS AI Model Hub, Docker Compose, SFTP, Single Sign-on, Bash]
facts:
  - { value: '4', label: 'produktive Installationen' }
  - { value: 'EU', label: 'Modelle und Daten' }
  - { value: 'DE + EN', label: 'Dokumente und Fragen' }
---

## Ausgangslage

Unternehmen haben ihr Wissen in Handbüchern, Arbeitsanweisungen, Verträgen und Protokollen – verteilt über Laufwerke und Postfächer. Neue Mitarbeitende fragen Kollegen, erfahrene suchen lange. Gleichzeitig dürfen diese Dokumente nicht einfach an einen US-Chatbot gehen.

## Ansatz

Statt für jeden Kunden ein Einzelstück zu bauen, habe ich ein **wiederholbares Setup** entwickelt, das sich in Tagen statt Wochen auf einem neuen Server installieren lässt:

- **Retrieval-Augmented Generation:** Antworten entstehen nur aus den freigegebenen Dokumenten und nennen ihre Quelle – nachprüfbar statt „die KI hat gesagt“.
- **Modelle aus der EU** über den IONOS AI Model Hub; Dokumente und Index bleiben auf dem Server des Kunden.
- **Einfache Befüllung:** Dokumente kommen per SFTP-Upload oder über Single Sign-on in das System und werden automatisch verarbeitet.
- **Qualität messen, nicht schätzen:** Zu jeder Installation gehört ein Evaluations-Fragensatz, mit dem sich prüfen lässt, ob Antworten nach einem Update noch stimmen.
- **Ein Release- und Deploy-Skript** spielt neue Versionen reproduzierbar auf alle Server aus.

## Ergebnis

Das Setup läuft heute auf **drei Kundenservern und dem Server der Agentur**. Mitarbeitende stellen Fragen wie „Wie läuft eine Reklamation ab?“ und erhalten eine Antwort mit Verweis auf die passende Arbeitsanweisung.

## Was ich daraus mitnehme

Der schwierige Teil ist selten das Modell, sondern alles drumherum: saubere Dokumente, Zugriffsrechte, ein Weg, Qualität zu messen, und ein Rollout, der beim vierten Kunden genauso funktioniert wie beim ersten.
