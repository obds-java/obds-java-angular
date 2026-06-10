---
theme: default
title: "Angular Features"
subtitle: "From Classic Patterns to the New Angular"
author: "Andrei Tomas - Java Practice Meeting — June 2026"
highlighter: shiki
lineNumbers: true
drawings:
  persist: false
transition: slide-left
mdc: true
layout: center
class: pt-28 text-center
notes: |
  Ablauf & Timing (ca. 180 Minuten)

  2) 00:15–00:45 — Einführung & Konzepte: Signals vs RxJS (30')
     - Konzept, Beispiele, computed/effect
     - Live‑Snippet: einfache Signal‑Komponente (ich zeige, dann Teilnehmer ausprobieren)
     - Interaktion: kurze Q&A (5')

  3) 00:45–01:10 — Neues Template Control Flow: @if/@for/@switch (25')
     - Syntaxvergleich: klassisch vs. neue Direktiven
     - Demo: Umstellung einer kleinen Liste in der Todo‑App
     - Aufgabe 1 (10'): Teilnehmer ersetzen einen *ngFor durch @for in einer Kopie der Datei

  4) 01:10–01:20 — Pause / Fragen (10')

  5) 01:20–02:00 — Hands‑On 1: Refactor Todo App to Signals (40')
     - Ziel: Lokale Komponente mit Signals umsetzen (oder BehaviorSubject‑Version zeigen)
     - Schritte: ich zeige Anfang, Teilnehmer arbeiten in Paaren
     - Hints: wenn blockiert, schaue ich jeweils kurz vorbei

  6) 02:00–02:15 — Kaffeepause (15')

  7) 02:15–02:45 — @defer & Performance Patterns (30')
     - Erklärung: wann @defer nutzen, trigger options, fallback/placeholder
     - Demo: Stats‑Panel lazy laden (ich switche zur Demo‑Slide)
     - Kleine Übung: Teilnehmer aktivieren @defer für einen nicht‑kritischen Teil

  8) 02:45–03:15 — Hands‑On 2: Integrate Signals with Backend (30')
     - Aufgabe: Ersetzt/verglichenes Pattern (BehaviorSubject ↔ Signals) für die Todo‑Liste
     - Ziel: saubere ViewModel‑Struktur, einfache undo/redo oder bulk delete
     - Abschluss: kurze Präsentation der Lösungen (je Team 2 Minuten)

  9) 03:15–03:30 — Wrap‑up, Best Practices & Q&A (15')
     - Entscheidungsleitfaden: wann Signals, wann RxJS
     - Ressourcen, weiterführende Links, Cheatsheet

  Praktisches Setup (vor der Session prüfen):
  - <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="currentColor" style="vertical-align:middle;margin-right:6px;">
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.28.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.19 0 .21.15.46.55.38A8.013 8.013 0 0 0 16 8c0-4.42-3.58-8-8-8z"/>
    </svg> Git: Repository `obds-java-angular` geklont und Branch bereit
  - Node >= 18 empfohlen, npm installiert
  - IDE mit Typescript/Angular Unterstützung
  - Backend optional: Spring Boot läuft auf :8080 (für live demo) — sonst Mock nutzen
  - Slidev Presenter Mode offen (Presenter UI zeigt diese Notes)

  Presenter‑Cues während der Session:
  - "Start Live Coding" — öffne `frontend/src/app/app.component.ts` und wechsle zum Beispielbranch
  - "Hands‑On Start" — bitte alle in eigene Branches: `git checkout -b workshop/<name>`
  - Wenn Zeit knapp: Priorisiere die Hands‑On Aufgaben (1 vor 2)

  Exercise Hints (short):
  - Bei Refactor: first extract state into a BehaviorSubject or Signal, then derive filtered lists via computed or map()
  - Keep `vm$` pattern if multiple derived values are needed for the template
  - Use `takeUntil` or `destroy$` for long‑living subscriptions when using RxJS

  Troubleshooting quick fixes:
  - If Slidev startup fails, check for local `node_modules` in `slides/` causing path conflicts on Windows
  - If backend 8080 unreachable, run `mvn spring-boot:run` in repo root or use `npm run mock` (if prepared)

  Extras (optional):
  - Show `Zoneless Angular` slide if the audience is advanced
  - Skip deeper rxjs operators if audience prefers practical coding time

  Viel Erfolg — interaktiv bleiben, bitte Fragen jederzeit!
---

# Angular Modern Features
## From Classic to the New Angular

<div class="pt-12 text-gray-400">
  Andrei Tomas - Java Practice Meeting — June 2026
</div>

<div class="h-12"></div>

<!--
Hallo zusammen,

  Willkommen zur heutigen Hands-On Angular Session über ein paar Angular‑Features.
   
  - Kontext: Angular entwickelt sich weiter, und mit den neuen Versionen kommen spannende Features, die die Art und Weise, wie wir Angular‑Apps schreiben, verändern können.
Heute schauen wir uns einige davon an — von neuen Template‑Syntaxen bis zu reaktiven State‑Management‑Optionen.
  - Ziel: Am Ende sollt ihr ein gutes Verständnis dafür haben, was diese neuen Features sind, wie sie sich von den klassischen Ansätzen unterscheiden, und wann ihr sie in euren Projekten einsetzen könnt.
-->

---
layout: intro
class: pt-20 text-center
---

# Agenda

<div style="height:24px"></div>

<v-clicks>

1. 🔰 Introduction
2. 🛠️ Setup IDE / Workspace
3. 🤖 AI in Chrome DevTools - Quick Demo
4. 🏛️ The Classic Structural Directives (deprecated since Angular 20)
5. 🔄 New Control Flow Syntax — `@if`, `@for`, `@switch`
6. 🔁 RxJS — Observables & BehaviorSubject
7. 🕵️ Zone.js (default change detection library)
8.  ⚡ Signals — reactive primitives
9. 🧩 `@defer` — lazy loading in templates
10. 🔮 What's next in Angular?

</v-clicks>

---
layout: section
class: text-left
---

<div style="display:flex;flex-direction:column;align-items:center;justify-content:center;padding:0 24px;">
  <div style="font-size:58px; font-weight:700; margin-bottom:12px;">Introduction</div>
</div>

<!--
- Begrüßung: "Hallo zusammen, wir machen heute einen interaktiven Workshop zu modernen Angular‑Features."
 
- Frage 1: "Wie viele von euch haben bereits mit Angular gearbeitet? Bitte kurz Handzeichen."
  - Frage 2: "Welche Angular‑Version nutzt ihr zurzeit hauptsächlich?" (schnelle Umfrage, Hands‑Up)
  - Frage 3; "Welche ist die neueste Angular‑Version, die ihr kennt? Gibt es schon Features, die ihr ausprobiert habt?" (kurze Diskussion)
-->

---
layout: section
class: center
---

<div style="font-size:48px; font-weight:700; margin-bottom:8px;">Setup IDE / Workspace</div>

<div style="height:18px"></div>
<div style="height:18px"></div>
<div style="height:18px"></div>
Github Link:
<a href="https://github.com/AndreiTomasBD/obds-java-angular.git" target="_blank" rel="noopener" style="font-size:20px;">https://github.com/AndreiTomasBD/obds-java-angular.git</a>

<div style="height:10px"></div>

<div style="font-size:14px; color:rgba(0,0,0,0.65);">Prerequisites: IntelliJ (or other IDE) · Node.js (>=20) · npm · Java 25 · Maven</div>

<!--
1) 00:00–00:15 — Begrüßung & Setup (15')
     - Prüfen: Node, npm, Git, IDE geöffnet, Repo geklont / Branch bereit
     - Hinweis: Falls jemand Probleme hat, kurz melden, wir helfen (pairing)
-->

---

# The Demo App

A full-stack **Todo App** — Spring Boot backend + Angular frontend.

```
obds-java-angular/
├── src/                        ← Spring Boot (Java)
│   └── main/java/org/orange/
│       ├── todo/
│       │   ├── Todo.java
│       │   ├── TodoController.java
│       │   └── TodoRepository.java
│       └── config/EnableCorsConfig.java
└── frontend/                   ← Angular (Standalone)
    └── src/app/
        ├── app.component.ts    ← BehaviorSubject + vm$
        ├── app.component.html  ← *ngIf, *ngFor, ngSwitch
        ├── todo.service.ts     ← HttpClient Observables
        └── todo-stats.component.ts
```

---
layout: section
class: center
---

<div style="font-size:48px; font-weight:700; margin-bottom:8px;">🤖 AI in Chrome DevTools - Quick Demo</div>

- Open Chrome and the app (http://localhost:4200 or your running frontend)
- Open Chrome DevTools (F12) → choose `Console` (or `Sources` / `Snippets`)
- Quick demo: run a small fetch in the Console to inspect the backend data and try a tiny transformation with JS

```javascript
fetch('/api/todos')
  .then(r => r.json())
  .then(todos => console.table(todos));
```

- If your Chrome has an AI panel/experimental features, paste a short prompt or use the Console to synthesize insights from the returned data

<!--
max 10-15 Minuten

- CSS Examples
- Network Tab Example
- Performance maybe?

Open the Console in AI Assistance in Chrome
write the following fetch 

fetch('http://localhost:8080/api/todos')
  .then(response => response.json())
  .then(data => console.log('Todos API Data:', data))
  .catch(error => console.error('Error fetching todos:', error));

Or ask for a call which was made in the network tab

allow pasting in console => to be able to execute statements 

modify CSS 

Move to the network tab, and ask AI about one request which was made
-->

---

<div style="font-size:20px; font-weight:700;"> 🏛️ The Classic Structural Directives (deprecated since Angular 20) </div>
<div style="margin-bottom:10px"></div>
Angular has always provided structural directives for template control flow.

```html
<!-- Conditional rendering (with guest branch) -->
<div *ngIf="isLoggedIn; else guestOrLogin">
  Welcome back!
</div>
<ng-template #guestOrLogin>
  <ng-container *ngIf="isGuest; else pleaseLogin">
    Browsing as guest.
  </ng-container>
</ng-template>
<ng-template #pleaseLogin>
  Please log in.
</ng-template>

<!-- List rendering -->
<li *ngFor="let item of items; trackBy: trackById">
  {{ item.name }}
</li>

<!-- Switch -->
<ng-container [ngSwitch]="status">
  <span *ngSwitchCase="'active'">🟢 Active</span>
  <span *ngSwitchCase="'inactive'">🔴 Inactive</span>
  <span *ngSwitchDefault>❓ Unknown</span>
</ng-container>
```

<!--
03:00 Minuten

Das "alte" Angular Classic Structural Directives sind seit Angular 20 als deprecated markiert, kann sein dass zukünftig, die gelöscht, nicht mehr verwendet werden kann

trackBy war Optional in ältere Versionen, aber als Optimierung gedacht, kennt jemand für was? 

By default, *ngFor tracks items by object reference. When you replace the array (e.g. after an API call), Angular sees all references as new and destroys + recreates every DOM element, even if the data looks identical.

Now Angular compares by item.id instead of object reference. Only items whose ID is new or gone get added/removed from the DOM — everything else is reused.
-->

---

<div style="font-size:24px; font-weight:700; margin-bottom:0px;"> 🔄 @if Control Flow Syntax </div>
`@if` — Built-in Conditional. Replaces `*ngIf` / `ng-template #else`. No import needed!

```html
@if (isLoggedIn) {
  <p>Welcome back!</p>
} @else if (isGuest) {
  <p>Browsing as guest.</p>
} @else {
  <p>Please log in.</p>
}
```
<div class="mt-2 bg-yellow-50 rounded border border-yellow-200">
  ✅ No more <code>ng-template</code> boilerplate. Native <code>@else if</code> support.
</div><b>vs the classic way</b>

```html
<ng-container *ngIf="isLoggedIn; else guestOrLogin">
  <p>Welcome back!</p>
</ng-container>
<ng-template #guestOrLogin>
  <ng-container *ngIf="isGuest; else pleaseLogin">
    <p>Browsing as guest.</p>
  </ng-container>
</ng-template>
<ng-template #pleaseLogin>
  <p>Please log in.</p>
</ng-template>
```

<!--
01:00 Minute

Kode ein bisschen lesbarer, mehr rein Java, weniger als HTML Tags spezifisch, ein Mix vom Javascript Syntax und HTML (aber vielleicht dass ist was Angular will) - meistens sind Java Entwickler
-->

---
layout: section
class: center
---

<div style="font-size:48px; font-weight:700; margin-bottom:18px;"> 🧑‍💻 Exercise 1 — @if </div>

<div style="font-size:18px; color:rgba(0,0,0,0.75); margin-bottom:12px;">Start from the <code>main</code> branch of the example application and implement the refactor: replace the classic <code>*ngIf</code> patterns with the new <code>@if</code> control-flow syntax in the template(s).</div>

<!--
05:00 Minuten
-->

---

<div style="font-size:48px; font-weight:700; margin-bottom:8px;"> 🔄 @for Control Flow Syntax </div>
<div style="margin-bottom:20px">`track` is now **mandatory** (was optional in `trackBy`).</div>

```html
@for (item of items; track item.id) {
  <li>{{ item.name }}</li>
} @empty {
  <li>No items found.</li>
}
```

<div style="height:12px; margin-top:10px; margin-bottom:10px;"></div>
<b>vs the classic way:</b>

```html
<li *ngFor="let item of items; trackBy: trackById">
  {{ item.name }}
</li>
```

<!--
1 Minute

on track you can write an attribute, which identifies your row unique
-->

---
layout: section
class: center
---

<div style="font-size:48px; font-weight:700; margin-bottom:18px;"> 🧑‍💻 Exercise 2 - @for </div>

<div style="font-size:18px; color:rgba(0,0,0,0.75); margin-bottom:12px;">Start from the <code>01_if_solution</code> branch of the example application and implement the refactor: replace the classic <code>*ngFor</code> patterns with the new <code>@for</code> control-flow syntax in the template(s).</div>

<!--
SET TIMER 5 Minute Exercise + Solution
-->

---

<div style="font-size:48px; font-weight:700; margin-bottom:8px;"> 🔄 @switch Control Flow Syntax </div>
<div style="margin-bottom:20px"></div>

```html
@switch (status) {
  @case ('active') {
    <span>🟢 Active</span>
  }
  @case ('inactive') {
    <span>🔴 Inactive</span>
  }
  @default {
    <span>❓ Unknown</span>
  }
}
```

<div style="height:12px; margin-bottom:10px;"></div>
<b>vs the classic way:</b>

```html
<!-- Switch -->
<ng-container [ngSwitch]="status">
  <span *ngSwitchCase="'active'">🟢 Active</span>
  <span *ngSwitchCase="'inactive'">🔴 Inactive</span>
  <span *ngSwitchDefault>❓ Unknown</span>
</ng-container>
```

<!--
1 Minute Presentation
-->

---
layout: section
class: center
---

<div style="font-size:48px; font-weight:700; margin-bottom:18px;"> 🧑‍💻 Exercise 3 — @switch </div>

<div style="font-size:18px; color:rgba(0,0,0,0.75); margin-bottom:12px;">Start from the <code>02_for_solution</code> branch of the example application and implement the refactor: replace the classic <code>*ngSwitch</code> patterns with the new <code>@switch</code> control-flow syntax in the template(s).</div>

<!--
SET TIMER 5 Minute Exercise + Solution
-->

---
layout: section
class: center
---
<div style="font-size:48px; font-weight:700; margin-bottom:18px;"> 🧑 Manual migration only? </div>

---
layout: section
class: center
---
<div style="font-size:48px; font-weight:700; margin-bottom:18px;"> 🤖 No, no... AI is here for me </div>
<div style="font-size:20px; font-weight:200; margin-bottom:18px;"> (or Angular directly: ng generate @angular/core:control-flow :) ) </div>

---

<div style="font-size:40px; font-weight:700; margin-bottom:8px;"> 🔁 RxJS — Observables </div>
A short recap of RxJS Observables and common operators used in Angular apps.

```typescript
// service: returns an Observable from HttpClient
getAll(): Observable<Todo[]> {
  return this.http.get<Todo[]>('/api/todos')
    .pipe(
      catchError(() => of([])) // simple error fallback
    );
}
// component: search example with operators and async usage
searchResults$ = this.searchControl.valueChanges.pipe(
  debounceTime(300),
  distinctUntilChanged(),
  switchMap(term => this.todoService.search(term)),
  catchError(() => of([]))
);
```
Use the `async` pipe in templates to subscribe automatically:
```html
<ul>
  <li *ngFor="let t of searchResults$ | async">{{ t.title }}</li>
</ul>
```

<!--
5 Minuten Rx JS Observables

Kurze Stichpunkte für die Präsentation:

Ein Observable ist ein Kernkonzept aus RxJS und repräsentiert ein Pipe über die Zeit.
Stell es euch wie ein Rohr vor — Daten fließen hindurch, und ihr könnt es abonnieren, um auf jeden neuen Wert zu reagieren, sobald er eintrifft. 

Dieser Wert kann alles sein — eine HTTP-Antwort, ein Benutzer-Event, ein Timer oder eine Zustandsänderung. Das Wichtigste zu verstehen ist, dass ein Observable lazy ist — es tut nichts, bis jemand es abonniert.

- RxJS bietet viele Operatoren (debounceTime, switchMap, catchError) —

debounceTime ist ein RxJS-Operator, der das Aussenden eines Wertes verzögert, bis eine bestimmte Zeitspanne vergangen ist, ohne dass ein neuer Wert reingekommen ist.

Das klassische Beispiel ist ein Suchfeld — ohne diesen Operator würde jeder einzelne Tastendruck eine HTTP-Anfrage auslösen. Mit debounceTime wartet man, bis der Benutzer aufgehört hat zu tippen — z.B. 300ms — bevor die Anfrage abgeschickt wird:

switchMap - nach 300 Millisekunden ruft man die Backend Methode search das ein Observable Resultat zurückliefert. Aber alles lazy, wird nur eine Definition sein. Die Resultate werden angezeigt, erst an jemand an das subscribe (Beispiel hier mit async)

Und wenn du fertig bist, solltest du das Abonnement beenden (unsubscribe), um Memory Leaks zu vermeiden.

Aber ein einfaches Observable hat eine Einschränkung — es ist read only. Du kannst es abhören, aber du kannst von außen keine neuen Werte hineinschicken. Und genau da kommt der BehaviorSubject ins Spiel.
-->

---

<div style="font-size:40px; font-weight:700; margin-bottom:0px;"> 🔁 RxJS — BehaviorSubject </div>
The classic approach to reactive local state in a component:

```typescript
export class TodoComponent implements OnInit, OnDestroy {
  private destroy$ = new Subject<void>();

  private todos$$ = new BehaviorSubject<Todo[]>([]);
  private loading$$ = new BehaviorSubject<boolean>(false);

  // Combine everything into one ViewModel observable
  vm$ = combineLatest({
    todos: this.todos$$,
    loading: this.loading$$,
  });
  ngOnInit() {
    this.todoService.getAll()
      .pipe(takeUntil(this.destroy$))
      .subscribe(data => this.todos$$.next(data));
  }
  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
```

<button v-on:click="$slidev.nav.go(22)" style="position:absolute; top:16px; right:24px; padding:6px 14px; background:#e2e8f0; border:none; border-radius:6px; cursor:pointer; font-size:13px;">
  ← Slide Signals in a Component
</button>

<!--
5 Minuten 

Ein BehaviorSubject ist ein RxJS Subject, das immer den letzten Wert speichert und diesen Wert neuen Abonnenten sofort beim Abonnieren mitteilt. 

Es ist nützlich, um Zustände darzustellen, die einen aktuellen Wert haben — wie Ladezustände, Listen oder Auswahl- und Filterzustände — und ermöglicht bei Bedarf einen synchronen Zugriff über .getValue().

In diesem Fall, hat man 2 BehaviorSubject: eins für todos und eins für loading dass ermöglicht die TODOs Daten zu laden, und loading dass ein potenzielles Loop aufs UI zu zeigen

Backend Kode: Welche BehaviorSubject are used? 
todos - inkludiert die Liste vom Backend
filter - filtriert die Ergebnisse
showStats - zeigt Statistiken oder ausblendet Statistiken
-->

---

<div style="font-size:48px; font-weight:700; margin-bottom:8px;"> 🔁 RxJS — BehaviorSubject </div>

Consuming the ViewModel in the template with the `async` pipe:

```html
<ng-container *ngIf="vm$ | async as vm">

  <div *ngIf="vm.loading" class="loading">Loading...</div>

  <ul *ngIf="!vm.loading">
    <li *ngFor="let todo of vm.todos">
      {{ todo.title }}
    </li>
  </ul>

</ng-container>
```

<div class="mt-4 p-3 bg-blue-50 rounded border border-blue-200">
💡 <strong>One <code>async</code> pipe</strong> at the root → one subscription, automatic unsubscribe on destroy.
</div>

<!--
5 Minuten mit den anderen Slide zusammen
-->

---

<div style="font-size:40px; font-weight:700; margin-bottom:80px;">🕵️ Zone.js (default change detection library)</div>

<v-clicks style="font-size: 20px">

- **Third-party library**, core dependency since Angular 2
- Notifies Angular after every **async operation**
- Triggers **change detection** on the entire component tree after every event
- Adds approx. **~100kb** to the bundle
- Extra CPU load on large apps, due to unnecessary checks on every component
- Alternative since Angular 18: **Signals & Zoneless**, Zone.js is no longer needed

</v-clicks>

<!--
5 Minuten

Zone.js ist eine externe Bibliothek, die seit Angular 2 als Kernabhängigkeit verwendet wird.
Sie funktioniert, indem sie Browser-APIs wie setTimeout, HTTP-Aufrufe und Click-Events überwacht.
Nach jeder asynchronen Operation benachrichtigt sie Angular, dass sich etwas geändert haben könnte.
Angular prüft daraufhin den gesamten Komponentenbaum — auch Komponenten, die gar nichts mit dem Event zu tun haben.
Das ist ineffizient, hat aber jahrelang gut funktioniert.
Mit der Einführung von Signals weiß Angular jetzt genau, welche Komponente sich geändert hat — Zone.js wird dadurch überflüssig.
Ab Angular 18 kann man Zone.js vollständig entfernen und auf Zoneless Change Detection umsteigen.
-->

---
layout: section
class: center
---

<div style="font-size:48px; font-weight:700; margin-bottom:18px;"> ⚡ Signals </div>

<!--
02:00

Signals wurden in Angular 16, und als Stable vom 17, als einfachere und modernere Methode zur Zustandsverwaltung eingeführt — direkt in Angular integriert, ohne RxJS zu benötigen.

Die Motivation dahinter war klar — RxJS und BehaviorSubject sind mächtig, aber sie bringen viel Boilerplate und Komplexität mit sich. Man muss Subscriptions verwalten, daran denken zu unsubscriben, und die Lernkurve ist für Einsteiger steil.
-->

---

<div style="font-size:28px; font-weight:700; margin-bottom:18px;"> ⚡ What is a Signal? </div>

A **Signal** is a reactive primitive introduced in Angular 16 (stable in v17).

```typescript
import { signal, computed, effect } from '@angular/core';

// Writable signal
const count = signal(0);

// Read the value
console.log(count()); // 0

// Update the value
count.set(5);
count.update(v => v + 1);

// Computed (derived, lazy, memoised)
const doubled = computed(() => count() * 2);

// Effect — runs whenever dependencies change
effect(() => {
  console.log('Count changed:', count());
});
```

<div class="mt-4 p-3 bg-green-50 rounded border border-green-200">
⚡ Signals are <strong>synchronous</strong>, <strong>fine-grained</strong>, and do not require RxJS.
</div>

<!--
3 Minuten

Ein Signal ist im Wesentlichen ein Wrapper um einen Wert, den Angular verfolgen kann. Wenn sich der Wert ändert, weiß Angular genau, welche Teile der UI davon abhängen, und aktualisiert nur diese — was die Change Detection deutlich effizienter macht.

Ein Signal zu erstellen und zu verwenden ist unkompliziert:

Angular hat auch computed Signals eingeführt — Werte, die automatisch aus anderen Signals abgeleitet werden und sich aktualisieren, sobald sich ihre Abhängigkeiten ändern: (Beispiel computed)

Und Effects — Seiteneffekte, die automatisch ausgeführt werden, wenn sich ein Signal, von dem sie abhängen, ändert: (Beispiel effect)

Die sind nicht in jedem Fall einen Ersatz für RxJS, aber für lokal State Management sind sie von Angular bevorzugt
-->

---

<div style="font-size:28px; font-weight:700; margin-bottom:18px;"> ⚡ Signals in a Component</div>

<button v-on:click="$slidev.nav.go(17)" style="position:absolute; top:16px; right:24px; padding:6px 14px; background:#e2e8f0; border:none; border-radius:6px; cursor:pointer; font-size:13px;">
  ← Slide RxJS BehaviorSubject
</button>

```typescript
export class TodoComponent implements OnInit {
  todos    = signal<Todo[]>([]);
  loading  = signal(false);
  filter   = signal<'all' | 'active' | 'completed'>('all');

  // Derived — recomputes only when todos() changes
  activeTodos    = computed(() => this.todos().filter(t => !t.completed));
  completedTodos = computed(() => this.todos().filter(t => t.completed));

  filteredTodos = computed(() => {
    const f = this.filter();
    if (f === 'active')    return this.activeTodos();
    if (f === 'completed') return this.completedTodos();
    return this.todos();
  });

  loadTodos() {
    this.loading.set(true);
    this.todoService.getAll().subscribe(data => {
      this.todos.set(data);
      this.loading.set(false);
    });
  }
}
```

<!--
Wir haben früher dasselbe Slide with Behavior Subject
In diesem Beispiel sehen wir, wie Signals in einer echten Angular-Komponente eingesetzt werden.

Wir haben drei einfache Signals:
- todos — enthält die Liste aller Todo-Einträge
- loading — ein einfaches Boolean-Signal, das anzeigt ob Daten geladen werden
- filter — speichert den aktuell ausgewählten Filter

Das Interessante sind die computed Signals darunter.
activeTodos und completedTodos werden automatisch aus dem todos-Signal abgeleitet.
Angular berechnet sie nur neu, wenn sich todos() tatsächlich ändert — nicht bei jedem Re-Render.

filteredTodos ist ein weiteres computed Signal, das von filter() und den anderen computed Signals abhängt.
Je nachdem welcher Filter aktiv ist, gibt es die passende Liste zurück.
Angular erkennt diese Abhängigkeiten automatisch — wir müssen nichts manuell konfigurieren.

In der loadTodos-Methode sehen wir wie loading gesetzt wird — true beim Start, false wenn die Daten ankommen.
Und todos.set(data) ersetzt die gesamte Liste mit den neu geladenen Daten.
Alle computed Signals, die von todos abhängen, werden dadurch automatisch neu berechnet.

Was hier auffällt: kein BehaviorSubject, kein subscribe für den Zustand, keine manuelle Change Detection.
Der Code ist deutlich einfacher zu lesen und zu verstehen.
-->

---
layout: section
---

# 🧩 `@defer` 
## Lazy Loading Templates

<!--
3 Minuten

@defer wurde in Angular 17 eingeführt — zusammen mit der neuen Control Flow Syntax
wie @if und @for.

Der Hauptzweck war, die initiale Ladezeit von Angular-Applikationen zu verbessern.
Vor @defer musste man schwere Komponenten manuell lazy laden — zum Beispiel über
lazy loaded Routes oder dynamische Imports. Das war umständlich und fehleranfällig.

Der Zusammenhang mit Signals ist interessant:
@defer und Signals verfolgen dasselbe Ziel — die Performance von Angular-Apps
grundlegend zu verbessern.

Signals optimieren die Change Detection — also wie Angular auf Zustandsänderungen reagiert.
@defer optimiert das initiale Laden — also wie viel JavaScript der Browser
beim ersten Aufruf der Seite herunterladen muss.

Zusammen bilden sie einen wichtigen Teil der neuen Angular-Architektur:
weniger JavaScript beim Start, schnellere Updates zur Laufzeit.
-->

---

<div style="font-size:48px; font-weight:700; margin-bottom:18px;"> @defer — What Is It? </div>

`@defer` allows **lazy loading a part of your template** — including the component's JS bundle — until a trigger condition is met.

<div style="margin-bottom: 60px"></div>

```html
@defer (on viewport) {
  <app-heavy-chart [data]="chartData" />
} @placeholder {
  <div class="skeleton"></div>
} @loading (minimum 300ms) {
  <div class="spinner">⏳ Loading chart...</div>
} @error {
  <div>❌ Failed to load chart.</div>
}
```

<!--
In diesem Beispiel sehen wir vier Blöcke:

Der erste Block ist der Hauptblock — also der eigentliche Inhalt, der lazy geladen wird.
Hier ist es eine schwere Chart-Komponente, inklusive ihres JavaScript-Bundles.
Das bedeutet: der Code für diese Komponente wird gar nicht erst heruntergeladen,
bis die Bedingung erfüllt ist.

"on viewport" ist der Trigger — Angular wartet, bis das Element in den sichtbaren Bereich
des Bildschirms gescrollt wird. Erst dann beginnt der Ladevorgang.
Das ist besonders nützlich für Komponenten, die sich weiter unten auf der Seite befinden
und vielleicht nie gesehen werden.

@placeholder ist das, was der Benutzer sieht, bevor der Ladevorgang überhaupt beginnt.
Also solange die Komponente noch nicht im Viewport ist. In diesem Fall ein Skeleton-Element —
ein grauer Platzhalter, der die Form des Inhalts andeutet.

@loading ist das, was während des Ladevorgangs angezeigt wird — also während Angular
das JavaScript-Bundle herunterlädt und die Komponente initialisiert.
Das "minimum 300ms" verhindert ein kurzes Aufblitzen des Spinners bei schnellen Verbindungen.

@error wird angezeigt, wenn das Laden fehlschlägt — zum Beispiel bei einem Netzwerkfehler.

Zusammengefasst: @defer verbessert die initiale Ladezeit der App, weil schwere Komponenten erst dann geladen werden, wenn der Benutzer sie tatsächlich braucht.
-->

---

<div style="font-size:38px; font-weight:700; margin-bottom:14px;"> @defer — Triggers </div>

<div style="display:grid; grid-template-columns:1fr 1fr; gap:24px; align-items:start;">

<table style="width:100%; border-collapse:collapse; font-size:15px;">
  <thead>
    <tr style="background:#1e1e2e; color:#cdd6f4;">
      <th style="padding:8px 12px; text-align:left; border:1px solid #444;">Trigger</th>
      <th style="padding:8px 12px; text-align:left; border:1px solid #444;">Description</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td style="padding:8px 12px; border:1px solid #444;"><code>on idle</code></td>
      <td style="padding:8px 12px; border:1px solid #444;">When the browser is idle (default)</td>
    </tr>
    <tr style="background:#ffffff10;">
      <td style="padding:8px 12px; border:1px solid #444;"><code>on viewport</code></td>
      <td style="padding:8px 12px; border:1px solid #444;">When the element enters the viewport</td>
    </tr>
    <tr>
      <td style="padding:8px 12px; border:1px solid #444;"><code>on immediate</code></td>
      <td style="padding:8px 12px; border:1pxleton #444;">As soon as possible after render</td>
    </tr>
    <tr style="background:#ffffff10;">
      <td style="padding:8px 12px; border:1px solid #444;"><code>on interaction</code></td>
      <td style="padding:8px 12px; border:1px solid #444;">On click / focus</td>
    </tr>
    <tr>
      <td style="padding:8px 12px; border:1px solid #444;"><code>on hover</code></td>
      <td style="padding:8px 12px; border:1px solid #444;">On mouse hover</td>
    </tr>
    <tr style="background:#ffffff10;">
      <td style="padding:8px 12px; border:1px solid #444;"><code>on timer(2s)</code></td>
      <td style="padding:8px 12px; border:1px solid #444;">After a fixed delay</td>
    </tr>
    <tr>
      <td style="padding:8px 12px; border:1px solid #444;"><code>when condition</code></td>
      <td style="padding:8px 12px; border:1px solid #444;">When a boolean expression becomes true (can be a signal)</td>
    </tr>
  </tbody>
</table>

<div>
  <div style="font-size:15px; margin-bottom:10px; opacity:0.9;">Example — load only when needed:</div>

```html
<!-- Load stats panel only 
     when user clicks "Show Stats" -->
@defer (when showStats) {
  <app-todo-stats [todos]="todos" />
} @loading (minimum 500ms) {
  <p>⏳ Calculating statistics...</p>
}
```

</div>
</div>

<!--
3 Minuten
-->

---
layout: section
class: center
---

<div style="font-size:48px; font-weight:700; margin-bottom:18px;"> 🧑‍💻 Exercise 4 — Signals & Defer </div>

<div style="">Familiarize & exercise on Angular Playground with <a href="https://angular.dev/tutorials/signals">Angular Signals</a> and <a href="https://angular.dev/tutorials/deferrable-views">@defer</a> </div>
<div style="font-size:18px; color:rgba(0,0,0,0.75); margin-bottom:12px;">If you fill already familiar, start from the <code>03_switch_solution</code> branch of the example application and try to implement usage of Signals instead of BehaviorSubject. Use @defer to load app-todo-stats, only when user clicks on the button </div>

<!--
20-25 Minuten Exercises
-->

---

<div style="margin-bottom:10px"></div>
<div style="font-size:28px; font-weight:700; margin-bottom:18px;"> Signals vs BehaviorSubject </div>

<table style="width:100%; border-collapse:collapse; font-size:18px;">
  <thead>
    <tr style="background:#1e1e2e; color:#cdd6f4;">
      <th style="padding:10px 14px; text-align:left; border:1px solid #444;">Feature</th>
      <th style="padding:10px 14px; text-align:left; border:1px solid #444;">BehaviorSubject</th>
      <th style="padding:10px 14px; text-align:left; border:1px solid #444;">Signal</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td style="padding:10px 14px; border:1px solid #444;">Synchronous read</td>
      <td style="padding:10px 14px; border:1px solid #444;"><code>.getValue()</code></td>
      <td style="padding:10px 14px; border:1px solid #444;"><code>value()</code></td>
    </tr>
    <tr style="background:#ffffff10;">
      <td style="padding:10px 14px; border:1px solid #444;">Update</td>
      <td style="padding:10px 14px; border:1px solid #444;"><code>.next(v)</code></td>
      <td style="padding:10px 14px; border:1px solid #444;"><code>.set(v)</code> / <code>.update()</code></td>
    </tr>
    <tr>
      <td style="padding:10px 14px; border:1px solid #444;">Derived state</td>
      <td style="padding:10px 14px; border:1px solid #444;"><code>pipe(map(...))</code></td>
      <td style="padding:10px 14px; border:1px solid #444;"><code>computed(() => ...)</code></td>
    </tr>
    <tr style="background:#ffffff10;">
      <td style="padding:10px 14px; border:1px solid #444;">Side effects</td>
      <td style="padding:10px 14px; border:1px solid #444;"><code>.subscribe()</code></td>
      <td style="padding:10px 14px; border:1px solid #444;"><code>effect(() => ...)</code></td>
    </tr>
    <tr>
      <td style="padding:10px 14px; border:1px solid #444;">Template consumption</td>
      <td style="padding:10px 14px; border:1px solid #444;"><code>async</code> pipe</td>
      <td style="padding:10px 14px; border:1px solid #444;">Direct call <code>value()</code></td>
    </tr>
    <tr style="background:#ffffff10;">
      <td style="padding:10px 14px; border:1px solid #444;">Cleanup needed</td>
      <td style="padding:10px 14px; border:1px solid #444;">✅ <code>takeUntil</code> / <code>unsubscribe</code></td>
      <td style="padding:10px 14px; border:1px solid #444;">❌ automatic</td>
    </tr>
    <tr>
      <td style="padding:10px 14px; border:1px solid #444;">Interop with RxJS</td>
      <td style="padding:10px 14px; border:1px solid #444;">Native</td>
      <td style="padding:10px 14px; border:1px solid #444;"><code>toObservable()</code> / <code>toSignal()</code></td>
    </tr>
  </tbody>
</table>

<!--
3 Minuten
-->

---
layout: section
---

# 📦 Standalone Components

---

# Standalone Components

Since Angular 14, components can declare their own dependencies — **no NgModule needed**.

```typescript
@Component({
  selector: 'app-todo',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterLink,
    TodoStatsComponent, // another standalone component
  ],
  templateUrl: './todo.component.html',
})
export class TodoComponent {}
```

<div class="mt-4 p-3 bg-purple-50 rounded border border-purple-200">
🚀 Standalone = simpler mental model, better tree-shaking, easier lazy loading.
</div>

---

# Bootstrapping Without NgModule

```typescript
// main.ts
import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from './app/app.component';
import { provideHttpClient } from '@angular/common/http';
import { provideRouter } from '@angular/router';

bootstrapApplication(AppComponent, {
  providers: [
    provideHttpClient(),
    provideRouter(routes),
  ]
});
```

No more `AppModule`! Providers are registered directly.

---
layout: section
---

# 🔮 What's Next in Angular?

---

<div style="font-size:48px; font-weight:700; margin-bottom:18px;"> Angular Roadmap — 2026 - 202x </div>

<v-clicks>

- ✅ **New Control Flow** (`@if`, `@for`, `@switch`, `@defer`) — stable v17
- ✅ **Signals** — stable since v17, `LinkedSignal` & `resource()` in v19
- ✅ **Standalone Components** by default — since v17
- ✅ **Signal-based Inputs / Outputs** — `input()`, `output()`, `model()` — v17+
- 🔄 **Signal-based Components** — `OnPush` by default, no Zone.js
- 🔄 **Zoneless Angular** — experimental, opt-in via `provideExperimentalZonelessChangeDetection()`
- 🔄 **`@let` template variables** — declare local variables in templates
- 🔄 **Incremental Hydration** — server-side rendering improvements with `@defer`
- 🔮 **Full Signal-based reactivity** — the long-term vision

</v-clicks>

---

# Signal Inputs / Outputs (v17+)

```typescript
@Component({ selector: 'app-todo-stats', standalone: true })
export class TodoStatsComponent {
  // Signal input — replaces @Input()
  todos = input<Todo[]>([]);

  // Computed from input signal
  total     = computed(() => this.todos().length);
  completed = computed(() => this.todos().filter(t => t.completed).length);
  active    = computed(() => this.total() - this.completed());

  // Signal output — replaces @Output() EventEmitter
  todoDeleted = output<number>();

  delete(id: number) {
    this.todoDeleted.emit(id);
  }
}
```

---

# `@let` — Template Variables (v18+)

No more awkward `*ngIf="x as y"` just to create a local variable:

```html
@let user = currentUser$ | async;
@let fullName = user.firstName + ' ' + user.lastName;
@let isAdmin = user.roles.includes('ADMIN');

<h1>Hello, {{ fullName }}!</h1>

@if (isAdmin) {
  <app-admin-panel />
}
```

---

# Zoneless Angular (Experimental)

```typescript
// main.ts
bootstrapApplication(AppComponent, {
  providers: [
    provideExperimentalZonelessChangeDetection(), // 👈
    provideHttpClient(),
  ]
});
```

With **Signals**, Angular can now track exactly which components need updating — **no Zone.js needed**.

Benefits:
- ⚡ Faster change detection
- 📦 Smaller bundle (no `zone.js`)
- 🔍 More predictable behaviour
- ✅ Better compatibility with native browser APIs

---
layout: center
---

# Summary

| Feature | Classic | Modern |
|---|---|---|
| Conditional | `*ngIf` | `@if` / `@else if` |
| List | `*ngFor` | `@for` + `@empty` |
| Switch | `[ngSwitch]` | `@switch` / `@case` |
| Lazy template | `*ngIf` + lazy routes | `@defer` |
| State | `BehaviorSubject` | `signal()` |
| Derived state | `pipe(map(...))` | `computed()` |
| Side effects | `.subscribe()` | `effect()` |
| Inputs | `@Input()` | `input()` |
| Outputs | `@Output()` | `output()` |
| Modules | NgModule | Standalone |

---
layout: end
---

# Thank You! 🙏

<div class="text-center mt-8">


**Ressources:**
Repo: obds-java-angular

Documentation: https://angular.dev/docs

Tutorials: https://angular.dev/tutorials

Angular Playground: https://angular.dev/playground

AI in Angular: https://angular.dev/ai


<div class="mt-10 text-gray-400">
  Andrei Tomas · Java Practice Meetings · June 2026
</div>

</div>
