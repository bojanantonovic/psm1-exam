import { Component, inject } from '@angular/core';

import { ExamService } from './exam.service';
import { StartPage } from './start-page';
import { ExamPage } from './exam-page';
import { ReviewPage } from './review-page';
import { ResultPage } from './result-page';

@Component({
  selector: 'app-root',
  imports: [StartPage, ExamPage, ReviewPage, ResultPage],
  template: `
    <header class="masthead">
      <span class="badge psm">PSM I</span>
      <span class="masthead-title">Practice Exam</span>
    </header>
    <main>
      @switch (exam.phase()) {
        @case ('start') { <app-start-page /> }
        @case ('exam') { <app-exam-page /> }
        @case ('review') { <app-review-page /> }
        @case ('result') { <app-result-page /> }
      }
    </main>
    <footer class="colophon">
      Independent practice app, not affiliated with or endorsed by Scrum.org. Questions written for this app;
      explanations draw on «The Scrum Guide» (2020) by Ken Schwaber and Jeff Sutherland, licensed CC BY-SA 4.0.
    </footer>
  `,
})
export class App {
  protected readonly exam: ExamService = inject(ExamService);
}
