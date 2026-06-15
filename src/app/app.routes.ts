import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home';
import { QuizComponent } from './components/quiz/quiz';
import { QuizCreatorComponent } from './components/quiz-creator/quiz-creator';
import { ArticleComponent } from './components/article/article';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'quiz/:id', component: QuizComponent },
  { path: 'artigo/:id', component: ArticleComponent },
  { path: 'criar', component: QuizCreatorComponent },
  { path: '**', redirectTo: '' }
];

