import { Component, inject } from '@angular/core';

import { AREAS, ExamService, PASS_MARK } from './exam.service';
import { BANK } from './bank';
import { ExamSettings, Question } from './question.model';
import { EXAM } from './exam.config';
import { ExamConfig } from './exam-config.model';

@Component({
  selector: 'app-start-page',
  template: `
    <h1>{{ config.title }} – practice exam</h1>
    <p>
      The exam simulates the real assessment: {{ config.formats }},
      a time limit, bookmarks and free navigation between the questions.
    </p>

    <table class="facts">
      <tr><th>Questions</th><td>{{ questionsText() }}</td></tr>
      <tr><th>Time limit</th><td>{{ timeLimitText() }}</td></tr>
      <tr><th>Passing score</th><td>{{ passMarkPercent }} %</td></tr>
    </table>

    <details class="figures">
      <summary>Scrum at a glance</summary>
      <img src="scrum_framework.svg" alt="The Scrum framework: Product Backlog with Product Goal, Sprint Planning, Sprint Backlog with Sprint Goal, Sprint with Daily Scrum, Increment with Definition of Done, Sprint Review and Sprint Retrospective" />
      <img src="scrum_values.svg" alt="The five Scrum Values – commitment, focus, openness, respect, courage – bring transparency, inspection and adaptation to life and build trust" />
    </details>

    <h2>Settings</h2>
    <div class="settings">
      <label class="switch-row">
        <input type="checkbox" [checked]="exam.settings().instantFeedback" (change)="toggle('instantFeedback', $event)" />
        <span><strong>Show the answer after each question</strong><br />
          <small>Practice mode: the correct answer and the explanation appear as soon as you have answered.
          Turn it off for a realistic exam, where you see the results only at the end.</small></span>
      </label>
      <label class="switch-row">
        <input type="checkbox" [checked]="exam.settings().shuffle" (change)="toggle('shuffle', $event)" />
        <span><strong>Shuffle questions and answers</strong></span>
      </label>
      <label class="field-row">
        <span>Number of questions</span>
        <select (change)="setNumber('questionCount', $event)">
          @for (count of questionCounts; track count) {
            <option [value]="count" [selected]="count === exam.settings().questionCount">{{ count }}</option>
          }
        </select>
      </label>
      <label class="field-row">
        <span>Time limit</span>
        <select (change)="setNumber('timeLimitMinutes', $event)">
          @for (minutes of timeLimits; track minutes) {
            <option [value]="minutes" [selected]="minutes === exam.settings().timeLimitMinutes">{{ minutes === 0 ? 'none' : minutes + ' min' }}</option>
          }
        </select>
      </label>
    </div>

    <h2>Focus areas</h2>
    <p><small>Practise all areas, or only the ones you tick. «Your result» adds up all finished exams on this device;
      areas below the pass mark count as weak.</small></p>
    <div class="area-actions">
      <button type="button" (click)="selectAll()" [class.selected]="allSelected()">All areas</button>
      <button type="button" (click)="selectWeak()" [disabled]="exam.weakAreas().length === 0">My weak areas ({{ exam.weakAreas().length }})</button>
      <button type="button" (click)="exam.resetHistory()" [disabled]="!hasHistory()">Reset my results</button>
    </div>
    <table class="areas">
      <thead><tr><th></th><th>Area</th><th>Questions</th><th>Your result</th></tr></thead>
      <tbody>
        @for (area of areas; track area) {
          <tr [class.weak]="isWeak(area)">
            <td><input type="checkbox" [attr.aria-label]="area" [checked]="isChosen(area)" (change)="toggleArea(area)" /></td>
            <td>{{ area }}</td>
            <td>{{ areaSize(area) }}</td>
            <td>{{ historyText(area) }}</td>
          </tr>
        }
      </tbody>
    </table>

    <div class="exam">
      <p><strong>Exam tip.</strong> {{ config.tip }}</p>
    </div>

    <p><button type="button" class="primary" (click)="exam.start()">Start exam</button></p>
  `,
})
export class StartPage {
  protected readonly exam: ExamService = inject(ExamService);
  protected readonly passMarkPercent: number = Math.round(PASS_MARK * 100);
  protected readonly config: ExamConfig = EXAM;
  protected readonly questionCounts: readonly number[] = EXAM.questionCounts;
  protected readonly timeLimits: readonly number[] = EXAM.timeLimits;
  protected readonly areas: readonly string[] = AREAS;

  protected questionsText(): string {
    const count: number = Math.min(this.exam.settings().questionCount, this.exam.poolSize());
    const scope: string = this.allSelected() ? '' : ` in ${this.exam.settings().focusAreas.length} selected area(s)`;
    return `${count} from a pool of ${this.exam.poolSize()}${scope}`;
  }

  protected allSelected(): boolean {
    return this.exam.settings().focusAreas.length === 0;
  }

  protected isChosen(area: string): boolean {
    return this.allSelected() || this.exam.settings().focusAreas.includes(area);
  }

  protected isWeak(area: string): boolean {
    return this.exam.weakAreas().includes(area);
  }

  protected areaSize(area: string): number {
    return BANK.filter((question: Question) => question.area === area).length;
  }

  protected hasHistory(): boolean {
    return Object.keys(this.exam.history()).length > 0;
  }

  protected historyText(area: string): string {
    const entry: { correct: number; total: number } | undefined = this.exam.history()[area];
    if (!entry || entry.total === 0) {
      return '–';
    }
    return `${entry.correct} / ${entry.total} (${Math.round((entry.correct / entry.total) * 100)} %)`;
  }

  protected toggleArea(area: string): void {
    const current: readonly string[] = this.allSelected() ? this.areas : this.exam.settings().focusAreas;
    const next: string[] = current.includes(area)
      ? current.filter((chosen: string) => chosen !== area)
      : this.areas.filter((chosen: string) => chosen === area || current.includes(chosen));
    this.exam.updateSettings({ focusAreas: next.length === this.areas.length || next.length === 0 ? [] : next });
  }

  protected selectAll(): void {
    this.exam.updateSettings({ focusAreas: [] });
  }

  protected selectWeak(): void {
    this.exam.updateSettings({ focusAreas: [...this.exam.weakAreas()] });
  }

  protected timeLimitText(): string {
    const minutes: number = this.exam.settings().timeLimitMinutes;
    return minutes === 0 ? 'none' : `${minutes} minutes`;
  }

  protected toggle(key: 'instantFeedback' | 'shuffle', event: Event): void {
    const checked: boolean = (event.target as HTMLInputElement).checked;
    this.exam.updateSettings({ [key]: checked } as Partial<ExamSettings>);
  }

  protected setNumber(key: 'questionCount' | 'timeLimitMinutes', event: Event): void {
    const value: number = Number((event.target as HTMLSelectElement).value);
    this.exam.updateSettings({ [key]: value } as Partial<ExamSettings>);
  }
}
